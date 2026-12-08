
// This script runs as a pi-subagents scripted workflow (https://github.com/nicobailon/pi-subagents):
//   subagent({ workflow: "./prompts/project-report/project-report-workflow.js", args: {...}, async: false })
// See AGENTS.md in this directory for the arguments and for how the result is used.
const meta = {
  name: 'project-report',
  description: 'Deep research RISC-V ecosystem status report -- new report from live findings, or (with existingReportPath) a full rewrite merging live findings with prior report content',
  phases: [
    { title: 'Search', detail: 'Sequential: GitHub MCP searches + web searches for non-GitHub sources' },
    { title: 'Fetch', detail: 'Sequential: deep reads of issues, PR status, build docs, RISE details' },
    { title: 'Verify', detail: 'Sequential: adversarial CI, package, and arch-code checks' },
    { title: 'Synthesize', detail: 'Write full report grounded in live findings + prior report' },
  ],
}

const proj = Array.isArray(args) ? args[0] : args

// Runtime adapter. Every step below is written as `await agent(prompt, { label, phase, schema })`.
// pi-subagents launches a child with `runs.run(key, { agent, task, ... })`, so these three plain
// helpers map one onto the other. They must stay plain functions that return the `runs.run`
// promise: the runtime rejects nested async helpers.
const STEP_AGENT = proj.agent || 'report-researcher'
const STEP_BOUNDS = `

Execution bounds:
- When a search returns more than 20 candidates, rank them and inspect only the 20 most relevant.
- Synthesize before exhausting the tool budget. Do not open every marginal search result.
- Return no more than 12,000 characters. Preserve direct URLs and the strongest evidence.`
let stepCount = 0
function agent(prompt, opts) {
  const o = opts || {}
  stepCount += 1
  const key = 'step-' + (stepCount < 10 ? '0' : '') + stepCount
  const child = {
    agent: STEP_AGENT,
    task: prompt + (o.bounded === false ? '' : STEP_BOUNDS),
    label: o.label || key,
    toolBudget: { soft: 48, hard: 64, block: '*' },
  }
  if (o.schema) child.outputSchema = o.schema
  if (o.output) child.output = o.output
  return runs.run(key, child).then(function (r) {
    if (!r || !r.ok) return null
    return o.schema ? r.structuredOutput : r.output
  })
}
function phase(title) { emit({ phase: title }) }
function log(message) { console.log(message) }
const ABORT_THRESHOLD = 1000
// Workflow scripts must be deterministic/resumable -- new Date()/Date.now() are disallowed at
// the top level. The orchestrator computes today's date and passes it in via args instead.
const reportDate = proj.reportDate
// proj.author (optional): the report's Author header value, "Name <email>" or
// "Name ([@login](https://github.com/login))" -- whoever launched the run. Left blank when the
// caller does not pass one; no author is ever assumed.
const reportAuthor = proj.author || ''
// Projects with no public repo (e.g. Geekbench) fall back to the homepage for every
// proj.repo reference below (search/fetch/verify agents and the non-GitHub WebSearch branches).
if (!proj.repo) proj.repo = proj.home
// proj.existingReportPath (optional): absolute path to the current project-reports/<slug>.md
// on disk. Passed as a path rather than inline text -- this script itself has no filesystem
// access, but the agents it spawns do (standard Read tool), and a path keeps this script's
// own per-call args payload small regardless of report size. When present, the Synthesize
// phase agents are told to Read it and merge it with live findings into one standalone
// rewrite instead of writing from live findings alone.
const existingReportPath = proj.existingReportPath || null

const slug = proj.slug || proj.name.toLowerCase().replace(/[\s.\/]+/g, '-')

// proj.registryPath (optional): absolute path to projects.yml (repo root), the single source
// of truth for canonical project names -- passed as a path for the same reason as
// existingReportPath above. The deps-extraction agent below greps it directly to resolve each
// dependency to its exact projects.yml `name:` spelling (or report it as not-yet-registered);
// this script's own JS trusts that agent's resolution rather than re-matching in code, so no
// registry array needs to cross the args boundary.
const registryPath = proj.registryPath || null

// Structured direct-dependency record -- forces uniform output from the deps-extraction agent
// (see start of Synthesize phase below), including its own registry resolution, so this
// script's JS can splice it into frontmatter deterministically without re-parsing free text.
const DEPENDENCY_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    dependencies: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          name: { type: 'string', description: 'the EXACT projects.yml name: spelling if found there (by name or synonym); otherwise the commonly-known project/library name' },
          relation: { type: 'string', enum: ['build-dependency', 'test-dependency', 'runtime-dependency'] },
          criticality: { type: 'string', enum: ['critical', 'optional'] },
          foundInRegistry: { type: 'boolean', description: 'true iff this dependency (by name or a known synonym) was found in the registry file' },
          repo: { type: 'string', description: 'source repo URL, best effort; only used when foundInRegistry is false' },
          home: { type: 'string', description: 'homepage URL, best effort; only used when foundInRegistry is false' },
        },
        required: ['name', 'relation', 'criticality', 'foundInRegistry'],
      },
    },
  },
  required: ['dependencies'],
}

// Parse owner/repo from URL for GitHub projects
// e.g. https://github.com/llvm/llvm-project -> owner=llvm, repo=llvm-project
// For non-GitHub projects (kernel.org, sourceware.org) ghOwner/ghRepo will be null
let ghOwner = null
let ghRepo = null
const ghMatch = proj.repo.match(/github\.com\/([^/]+)\/([^/]+)/)
if (ghMatch) {
  ghOwner = ghMatch[1]
  ghRepo = ghMatch[2].replace(/\.git$/, '')
}
log(`Project: ${proj.name} | GitHub: ${ghOwner ? ghOwner+'/'+ghRepo : 'NO (non-GitHub project)'}`)

// PEP 503 normalized PyPI name: the project graph mints PyPI identities from it
// (https://packagegraph.github.io/d/pkg/pypi/index/any/<name>)
const pypiName = proj.name.toLowerCase().replace(/[\s._-]+/g, '-')

// ── Phase 1: Search (fully sequential) ────────────────────────────────────
phase('Search')

log(`[1/8] Searching issues/PRs for ${proj.name} ...`)
const s1 = await agent(`Search for all RISC-V related issues and PRs for "${proj.name}".

${ghOwner ? `
This project is on GitHub at ${ghOwner}/${ghRepo}. Use the GitHub MCP tools for ALL GitHub operations:
- Use mcp__github__search_issues with query "riscv repo:${ghOwner}/${ghRepo}" to find issues
- Use mcp__github__search_issues with query "riscv64 repo:${ghOwner}/${ghRepo}" to find more
- Use mcp__github__search_pull_requests with query "riscv repo:${ghOwner}/${ghRepo}" to find PRs
- Use mcp__github__search_pull_requests with query "riscv64 repo:${ghOwner}/${ghRepo}" for more PRs
- Use mcp__github__search_commits with query "riscv repo:${ghOwner}/${ghRepo}" to find related commits
- For any tracking issue found, use mcp__github__issue_read with method "get" to fetch full content
- For any tracking issue, use mcp__github__issue_read with method "get_comments" to fetch all comments
` : `
This project is NOT on GitHub. Use WebSearch and WebFetch:
- WebSearch for "site:${proj.repo.replace(/https?:\/\//,'')} riscv64"
- WebSearch for "${proj.name} riscv64 patch"
- WebSearch for "${proj.name} riscv site:lore.kernel.org" if it is a kernel project
- Fetch the mailing list archives if available
`}

Also: WebSearch for "site:github.com ${proj.name} riscv64" and "${proj.name} riscv64 support"

For each issue/PR/commit found: record number/SHA, title, date, status (open/closed/merged), 2-sentence summary, direct URL.
Look for a master tracking issue for the riscv64 port.
If truly zero results, say "ZERO RISCV RESULTS: confirmed by searching [list what you searched]".`, {label: `${proj.name}:issues-prs`, phase: 'Search'})

log(`[2/8] Fetching CI configuration for ${proj.name} ...`)
const s2 = await agent(`Find and read all CI configuration for "${proj.name}" related to riscv64.

${ghOwner ? `
This project is on GitHub at ${ghOwner}/${ghRepo}. Use GitHub MCP tools:
- Use mcp__github__get_file_contents with owner="${ghOwner}", repo="${ghRepo}", path=".github/workflows" to list all workflow files
- For EACH workflow file listed, use mcp__github__get_file_contents to fetch its full content
- Search each file content for: "riscv", "riscv64", "linux/riscv64", "RISCV"
- Return the COMPLETE content of any file containing riscv references
- Check trigger conditions (on: push, pull_request, workflow_dispatch, schedule)
- Check runner type (ubuntu-latest = x86, riscv64 runner, QEMU)
Also check for .gitlab-ci.yml, Jenkinsfile, .cirrus.yml using mcp__github__get_file_contents
` : `
This project is NOT on GitHub. Use WebFetch:
- Fetch ${proj.repo} main page and look for CI links
- WebSearch for "${proj.name} riscv64 CI buildbot jenkins gitlab"
- For kernel projects, check https://lore.kernel.org for CI discussion
`}

If zero riscv64 CI found, say "NO RISCV64 CI: confirmed by reading [files checked]".`, {label: `${proj.name}:ci-config`, phase: 'Search'})

log(`[3/8] Checking package/release availability for ${proj.name} ...`)
const s3 = await agent(`Research binary package and release availability for "${proj.name}" on riscv64.

STEP 0 -- Query the project graph database first (fastest, most precise).
Use mcp__project-graph__project_graph_query to check whether an Ubuntu 26.04 (Resolute) binary package
for this project exists on riscv64. Try the most plausible Ubuntu package names: "${proj.name.toLowerCase()}", "python3-${proj.name.toLowerCase().replace(/[\s.]+/g,'-')}", "lib${proj.name.toLowerCase().replace(/[\s.]+/g,'-')}". Run these queries:

Ubuntu 26.04 riscv64 binary check:
  SELECT ?pkgName ?suite WHERE {
    ?pkg a <https://purl.org/packagegraph/ontology/deb#BinaryPackage> ;
         <https://purl.org/packagegraph/ontology/core#packageName> ?pkgName ;
         <https://purl.org/packagegraph/ontology/core#targetArchitecture> ?arch ;
         <https://purl.org/packagegraph/ontology/deb#inSuite> ?suite .
    ?arch <https://purl.org/packagegraph/ontology/core#architectureName> "riscv64" .
    FILTER(?suite = "resolute")
    FILTER(?pkgName IN ("${proj.name.toLowerCase()}", "python3-${proj.name.toLowerCase().replace(/[\s.]+/g,'-')}", "lib${proj.name.toLowerCase().replace(/[\s.]+/g,'-')}"))
  }

PyPI release check (every release PyPI lists, confirms upstream PyPI presence):
  SELECT ?version (COUNT(?file) AS ?files) WHERE {
    ?rel a <https://purl.org/packagegraph/ontology/pypi#PythonPackage> ;
         <https://purl.org/packagegraph/ontology/core#isVersionOf> <https://packagegraph.github.io/d/pkg/pypi/index/any/${pypiName}> ;
         <https://purl.org/packagegraph/ontology/core#hasVersion> ?ver .
    ?ver <https://purl.org/packagegraph/ontology/core#versionString> ?version .
    OPTIONAL { ?file <https://purl.org/packagegraph/ontology/core#hasVersion> ?ver ;
                     <http://www.w3.org/2000/01/rdf-schema#label> ?filename }
  } GROUP BY ?version ORDER BY ?version

PyPI riscv64 wheel check (every file uploaded for every release):
  SELECT ?version ?filename WHERE {
    ?file a <https://purl.org/packagegraph/ontology/pypi#Wheel> ;
          <https://purl.org/packagegraph/ontology/core#isVersionOf> <https://packagegraph.github.io/d/pkg/pypi/index/any/${pypiName}> ;
          <https://purl.org/packagegraph/ontology/core#targetArchitecture> <https://packagegraph.github.io/d/arch/riscv64> ;
          <https://purl.org/packagegraph/ontology/core#hasVersion> ?ver ;
          <http://www.w3.org/2000/01/rdf-schema#label> ?filename .
    ?ver <https://purl.org/packagegraph/ontology/core#versionString> ?version .
  } ORDER BY ?version ?filename

A non-empty Ubuntu 26.04 riscv64 result = strong confirmation the package is available for riscv64 in Ubuntu 26.04;
record the package name and suite. A non-empty PyPI release result = confirms the upstream PyPI package name and lists its releases.
A non-empty riscv64 wheel result = official riscv64 wheels on PyPI; record the first release that shipped one and the exact filenames for the latest release.
If the queries return empty, continue with live fallback checks below.

${ghOwner ? `
Use GitHub MCP to check releases:
- Use mcp__github__list_releases with owner="${ghOwner}", repo="${ghRepo}", perPage=5
- List ALL asset filenames from each release. Does any filename contain "riscv64" or "riscv"?
` : `
Check the project's release page via WebFetch: ${proj.repo}
`}

Also check these via WebFetch (not GitHub MCP):
1. PyPI: https://pypi.org/pypi/${proj.name.toLowerCase().replace(/[\s.]+/g,'-')}/json -- check "urls" array for "riscv64" in filenames
2. RISE wheel builder: https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/${proj.name.toLowerCase().replace(/[\s.]+/g,'-')}/
3. Ubuntu 26.04: https://packages.ubuntu.com/search?keywords=${encodeURIComponent(proj.name)}&suite=resolute&searchon=names&section=all

For each source: state the URL fetched (or query run), what you found, whether riscv64 is present.`, {label: `${proj.name}:packages`, phase: 'Search'})

log(`[4/8] Checking RISE Project involvement for ${proj.name} ...`)
const s4 = await agent(`Research RISE Project involvement with "${proj.name}".

Use WebFetch for all of the following:
1. Fetch https://riseproject.dev/blog -- scan ALL post titles and summaries for "${proj.name}"
2. If posts mention it, fetch the full post URL and extract all technical details
3. WebSearch "RISE project ${proj.name} riscv64" and "riseproject.dev ${proj.name}"
4. Fetch https://riseproject.gitlab.io/python/wheel_builder/ -- is "${proj.name}" listed?

${ghOwner ? `
Use GitHub MCP to check riseproject-dev org:
- Use mcp__github__search_repositories with query "${proj.name} org:riseproject-dev" to find related repos
- If a repo is found, use mcp__github__get_file_contents to fetch its README
` : `
WebSearch for "${proj.name} riscv64 site:github.com/riseproject-dev"
`}

Return every RISE blog post (date + URL), every riseproject-dev repo, RISE runner usage, funded work.
If nothing found: "NO RISE INVOLVEMENT: confirmed by checking [URLs searched]".`, {label: `${proj.name}:rise`, phase: 'Search'})

log(`[5/8] Searching arch-specific code for ${proj.name} ...`)
const s5 = await agent(`Find ALL architecture-specific code for "${proj.name}" relevant to RISC-V.

${ghOwner ? `
Use GitHub MCP search tools:
- mcp__github__search_code with query "riscv repo:${ghOwner}/${ghRepo}" -- list all matching files
- mcp__github__search_code with query "vfloat32m1_t repo:${ghOwner}/${ghRepo}" -- RVV intrinsics
- mcp__github__search_code with query "rvv repo:${ghOwner}/${ghRepo}" -- RVV references
- mcp__github__search_code with query "riscv64 repo:${ghOwner}/${ghRepo}" -- riscv64 references
- For each file found, use mcp__github__get_file_contents to fetch its actual content
- Report: path, line count, purpose, ISA extensions used (RVV, Zba, Zbb, etc.), complete or stub
` : `
Use WebFetch to search the source:
- WebSearch "site:${proj.repo.replace(/https?:\/\//,'')} riscv"
- WebSearch "${proj.name} riscv64 assembly kernel source"
- Fetch known arch directories if they exist
`}

Check for: arch/riscv/ directories, .S assembly files, JIT backends, SIMD dispatch for riscv64.
If zero: "NO RISCV ARCH CODE: confirmed by searching [queries run]".`, {label: `${proj.name}:arch-code`, phase: 'Search'})

log(`[6/8] Researching governance for ${proj.name} ...`)
const s6 = await agent(`Research governance, corporate sponsors, and port history for "${proj.name}".

${ghOwner ? `
Use GitHub MCP tools:
- mcp__github__get_file_contents with owner="${ghOwner}", repo="${ghRepo}", path="MAINTAINERS" (or OWNERS, CODEOWNERS)
- mcp__github__list_commits with owner="${ghOwner}", repo="${ghRepo}", perPage=30 -- identify top contributors
- mcp__github__search_commits with query="riscv repo:${ghOwner}/${ghRepo}" -- find first riscv commit
- Look for PLATFORMS.md, SUPPORT.md, docs/platforms/ using mcp__github__get_file_contents
` : `
Use WebFetch:
- Fetch ${proj.repo} for MAINTAINERS file
- WebSearch "${proj.name} riscv64 maintainer governance"
`}

Also use WebFetch:
- Fetch ${proj.home} -- extract governance model, foundation membership, license
- Fetch https://riseproject.dev -- check if project is a RISE member

Return: foundation, corporate maintainers with companies, first riscv commit date/author, tier policy, community stance on new ports.`, {label: `${proj.name}:governance`, phase: 'Search'})

log(`[7/8] Researching dependencies for ${proj.name} ...`)
const s7 = await agent(`Research critical dependencies of "${proj.name}" and their riscv64 status.

${ghOwner ? `
Use GitHub MCP to fetch the dependency manifest:
- mcp__github__get_file_contents with owner="${ghOwner}", repo="${ghRepo}", path="CMakeLists.txt" (or setup.py, go.mod, Cargo.toml, package.json -- try each)
- Parse to identify major dependencies with JIT backends, SIMD, numerics, crypto, compression, or memory allocators
- For each such dependency that is also on GitHub, use mcp__github__search_issues with query "riscv64 repo:<owner>/<repo>" to check for riscv64 issues
` : `
Use WebFetch to find the build/dependency files at ${proj.repo}
`}

For each major dependency identified, query the project graph to check riscv64 availability in Ubuntu 26.04.
Use mcp__project-graph__project_graph_query with a query like:
  SELECT ?pkgName ?suite WHERE {
    ?pkg a <https://purl.org/packagegraph/ontology/deb#BinaryPackage> ;
         <https://purl.org/packagegraph/ontology/core#packageName> ?pkgName ;
         <https://purl.org/packagegraph/ontology/core#targetArchitecture> ?arch ;
         <https://purl.org/packagegraph/ontology/deb#inSuite> ?suite .
    ?arch <https://purl.org/packagegraph/ontology/core#architectureName> "riscv64" .
    FILTER(?suite = "resolute")
    FILTER(?pkgName IN ("<dep1-ubname>", "<dep2-ubname>", ...))
  }
Try the most plausible Ubuntu package name for each dependency (e.g. "libfoo-dev", "python3-foo", "libfoo2").
A non-empty result = that dependency is available in Ubuntu 26.04 riscv64; record the suite.
A Dependency struct also carries hasDependency links -- you may also query:
  SELECT ?depName WHERE {
    ?pkg <https://purl.org/packagegraph/ontology/core#packageName> "<ubname>" ;
         <https://purl.org/packagegraph/ontology/core#hasDependency> ?dep .
    ?dep <https://purl.org/packagegraph/ontology/core#dependencyTarget> ?target .
    ?target <https://purl.org/packagegraph/ontology/core#packageName> ?depName
  }
to enumerate transitive dependencies for a given package (useful for confirming the full dependency chain).

For any dependency that is also listed in projects.yml (our RISC-V Ecosystem project scope), note:
"See status report at project-reports/<dependency-slug>.md" (slug = lowercased name with spaces/dots/slashes replaced by hyphens)

Return a dependency table: name, role, riscv64 build status, riscv64 test status, riscv64 release status, blocking issues.
For each dependency: note "graph: found in Ubuntu 26.04 riscv64 (<suite>)" or "graph: not found" as the first data point.`, {label: `${proj.name}:deps`, phase: 'Search'})

log(`[8/8] Searching perf benchmarks and bugs for ${proj.name} ...`)
const s8 = await agent(`Search for performance benchmarks and known bugs for "${proj.name}" on RISC-V.

${ghOwner ? `
Use GitHub MCP tools:
- mcp__github__search_issues with query "riscv64 performance repo:${ghOwner}/${ghRepo}"
- mcp__github__search_issues with query "riscv64 bug repo:${ghOwner}/${ghRepo}" (state: open)
- mcp__github__search_issues with query "riscv nan floating repo:${ghOwner}/${ghRepo}"
` : `
WebSearch "${proj.name} riscv64 bug" and "${proj.name} riscv64 performance issue"
`}

Also use WebFetch:
- WebSearch "${proj.name} riscv64 benchmark" and "${proj.name} riscv performance 2024 2025 2026"
- Fetch https://riseproject.dev/blog and look for performance posts about this project

Return: all benchmark data with sources and exact numbers, all open correctness/performance bugs with issue numbers.`, {label: `${proj.name}:perf-bugs`, phase: 'Search'})

const searches = [s1, s2, s3, s4, s5, s6, s7, s8]
const validSearches = searches.filter(Boolean)
const totalSearchLen = validSearches.join('').length
log(`Search phase complete: ${totalSearchLen} chars from ${validSearches.length} agents`)

if (totalSearchLen < ABORT_THRESHOLD) {
  log(`ABORT: Search returned only ${totalSearchLen} chars -- tools unavailable or rate-limited. Not writing report.`)
  return [{ name: proj.name, status: 'FAILED', reason: `Search returned only ${totalSearchLen} chars.` }]
}

const searchResults = validSearches.join('\n\n═══ SEARCH BOUNDARY ═══\n\n')

// ── Phase 2: Fetch (fully sequential) ─────────────────────────────────────
phase('Fetch')

log(`[1/4] Deep-reading key issues for ${proj.name} ...`)
const f1 = await agent(`For "${proj.name}" -- deep-read the most important riscv64 issues and PRs.

Based on this search data:
${searchResults.substring(0, 6000)}

${ghOwner ? `
Use GitHub MCP tools to fetch full content:
- Identify the 5 most important riscv64 issues/PRs (tracking issues, correctness bugs, CI additions, major features)
- For each issue: use mcp__github__issue_read with method="get" to fetch the full body
- For each issue: use mcp__github__issue_read with method="get_comments" to fetch all comments
- For each PR: use mcp__github__pull_request_read with method="get" for full details
- For each PR: use mcp__github__pull_request_read with method="get_review_comments" for review discussion
- Extract: exact error messages, proposed solutions, who is blocking/unblocking, prerequisite issues
` : `
Use WebFetch to read the full content of the most important issues/threads.
`}

Return the full extracted content for each issue/PR with its URL.`, {label: `${proj.name}:fetch-issues`, phase: 'Fetch'})

log(`[2/4] Verifying PR merge status for ${proj.name} ...`)
const f2 = await agent(`For "${proj.name}" -- verify all riscv64 PR merge statuses.

Based on this search data:
${searchResults.substring(0, 4000)}

${ghOwner ? `
For EVERY riscv64-related PR mentioned, use GitHub MCP:
- mcp__github__pull_request_read with method="get", owner="${ghOwner}", repo="${ghRepo}", pullNumber=<N>
- Check "merged_at" in the response: null + state="closed" means CLOSED WITHOUT MERGING
- Check "merged_at": not null means MERGED on that date
- Check state="open" means STILL OPEN
- For merged PRs: use mcp__github__get_commit with the merge_commit_sha to confirm the merge
` : `
WebFetch the PR/patch URLs to confirm their status.
`}

Return a table: PR/patch number | title | status (open/merged/closed-unmerged) | merged_at date | first release.`, {label: `${proj.name}:pr-status`, phase: 'Fetch'})

log(`[3/4] Fetching build docs for ${proj.name} ...`)
const f3 = await agent(`For "${proj.name}" -- fetch all build system documentation for riscv64.

${ghOwner ? `
Use GitHub MCP tools:
- mcp__github__get_file_contents with owner="${ghOwner}", repo="${ghRepo}", path="README.md"
- Try each of: "BUILDING.md", "INSTALL", "docs/building.md", "docs/cross-compilation.md"
- mcp__github__get_file_contents for "CMakeLists.txt" -- search content for "riscv"
- Look for cross-compilation toolchain file: try "cmake/riscv64.cmake", "cmake/toolchain-riscv64.cmake"
- Search for riscv64 Dockerfiles: try ".ci/docker/", "docker/", "Dockerfile.riscv64"
  using mcp__github__search_code with query "riscv64 repo:${ghOwner}/${ghRepo} filename:Dockerfile"
` : `
Use WebFetch to fetch build documentation from ${proj.repo}
`}

Return exact cmake/configure commands for riscv64, required toolchain versions (exact GCC/Clang minimums and why), known -DUSE_X=OFF flags, QEMU usage. Include full Dockerfile content if found.`, {label: `${proj.name}:build-docs`, phase: 'Fetch'})

log(`[4/4] Fetching RISE details and benchmarks for ${proj.name} ...`)
const f4 = await agent(`For "${proj.name}" -- fetch RISE Project details and published performance data.

Use WebFetch for all of the following:
1. Fetch full content of any RISE blog posts mentioning "${proj.name}"
2. Fetch https://riseproject.dev and extract the full member/project list
3. WebSearch "${proj.name} riscv64 vs arm64 performance 2024 2025 2026"
4. Fetch any linked benchmark reports or slides found in search results
5. WebSearch "${proj.name} riscv64 benchmark site:github.com"

Return: full text of RISE blog posts about this project, all quantitative benchmark data with methodology, RISE member list.`, {label: `${proj.name}:rise-deep`, phase: 'Fetch'})

const validFetches = [f1, f2, f3, f4].filter(Boolean)
log(`Fetch phase complete: ${validFetches.join('').length} chars`)
const fetchResults = validFetches.join('\n\n═══ FETCH BOUNDARY ═══\n\n')

// ── Phase 3: Verify (fully sequential) ────────────────────────────────────
phase('Verify')
const allFindings = searchResults + '\n\n══════ FETCHED SOURCES ══════\n\n' + fetchResults

log(`[1/3] Adversarially verifying CI for ${proj.name} ...`)
const v1 = await agent(`ADVERSARIAL VERIFICATION -- CI status for "${proj.name}".
Your job is to REFUTE any claim that riscv64 CI exists. Be a skeptic.

Evidence so far:
${allFindings.substring(0, 7000)}

${ghOwner ? `
Use GitHub MCP to verify directly:
- mcp__github__get_file_contents with owner="${ghOwner}", repo="${ghRepo}", path=".github/workflows" to list all workflow files
- For EACH workflow file, fetch its full content and search for "riscv"
- Paste the EXACT lines containing "riscv" from the YAML
- Check trigger: "on: push"? "on: pull_request"? "workflow_dispatch" only? Specific labels/tags only?
- Check runner type: ubuntu-latest (x86), arm runner, or dedicated riscv64 runner?
- Check what the job does: build only, or also runs tests? Uses QEMU?
` : `
Use WebFetch to check any CI configuration files at ${proj.repo}
`}

Final verdict: state EXACTLY what CI exists for riscv64 based on actual file content only. Reject any claim not backed by a file you read.`, {label: `${proj.name}:verify-ci`, phase: 'Verify'})

log(`[2/3] Adversarially verifying packages for ${proj.name} ...`)
const v2 = await agent(`ADVERSARIAL VERIFICATION -- binary/package availability for "${proj.name}" on riscv64.
Your job is to REFUTE any claim that a riscv64 binary exists. Be a skeptic.

Evidence so far:
${allFindings.substring(0, 7000)}

STEP 0 -- Query the project graph as authoritative cross-check.
Use mcp__project-graph__project_graph_query to query the Ubuntu 26.04 riscv64 binary package index directly.
This is more reliable than scraping packages.ubuntu.com.
  SELECT ?pkgName ?suite WHERE {
    ?pkg a <https://purl.org/packagegraph/ontology/deb#BinaryPackage> ;
         <https://purl.org/packagegraph/ontology/core#packageName> ?pkgName ;
         <https://purl.org/packagegraph/ontology/core#targetArchitecture> ?arch ;
         <https://purl.org/packagegraph/ontology/deb#inSuite> ?suite .
    ?arch <https://purl.org/packagegraph/ontology/core#architectureName> "riscv64" .
    FILTER(?suite = "resolute")
    FILTER(?pkgName IN ("${proj.name.toLowerCase()}", "python3-${proj.name.toLowerCase().replace(/[\s.]+/g,'-')}", "lib${proj.name.toLowerCase().replace(/[\s.]+/g,'-')}"))
  }
If the graph returns results, that is high-confidence confirmation the package exists on riscv64 in Ubuntu 26.04 -- record the package name and suite as verified evidence.
If the graph returns EMPTY but prior evidence claimed Ubuntu 26.04 riscv64 availability, flag this discrepancy as delta_vs_report.

Also query the PyPI files of every release (riscv64 wheels, all releases):
  SELECT ?version ?filename WHERE {
    ?file a <https://purl.org/packagegraph/ontology/pypi#Wheel> ;
          <https://purl.org/packagegraph/ontology/core#isVersionOf> <https://packagegraph.github.io/d/pkg/pypi/index/any/${pypiName}> ;
          <https://purl.org/packagegraph/ontology/core#targetArchitecture> <https://packagegraph.github.io/d/arch/riscv64> ;
          <https://purl.org/packagegraph/ontology/core#hasVersion> ?ver ;
          <http://www.w3.org/2000/01/rdf-schema#label> ?filename .
    ?ver <https://purl.org/packagegraph/ontology/core#versionString> ?version .
  } ORDER BY ?version ?filename
If prior evidence claims riscv64 PyPI wheels and this returns EMPTY (or the reverse), flag the discrepancy as delta_vs_report.

Use WebFetch to verify directly:
1. Fetch https://pypi.org/pypi/${proj.name.toLowerCase().replace(/[\s.]+/g,'-')}/json -- does any "urls[].filename" contain "riscv64"?
2. Fetch Ubuntu 26.04 packages: https://packages.ubuntu.com/search?keywords=${proj.name.toLowerCase().replace(/[\s.]+/g,'-')}&suite=resolute&searchon=names&section=all -- find riscv64 status
3. Fetch https://archriscv.felixc.at/?q=${encodeURIComponent(proj.name.toLowerCase())} -- is it listed with a version?

${ghOwner ? `
Use GitHub MCP to verify releases:
- mcp__github__list_releases with owner="${ghOwner}", repo="${ghRepo}", perPage=3
- List EVERY asset filename. Does any contain "riscv64"?
` : ''}

Final verdict: for each distribution channel, state whether riscv64 is available with exact evidence from graph query or API/page response.`, {label: `${proj.name}:verify-packages`, phase: 'Verify'})

log(`[3/3] Adversarially verifying arch code completeness for ${proj.name} ...`)
const v3 = await agent(`ADVERSARIAL VERIFICATION -- architecture-specific code completeness for "${proj.name}".
Your job is to assess whether the riscv64 implementation is complete or just a stub.

Evidence so far:
${allFindings.substring(0, 7000)}

${ghOwner ? `
Use GitHub MCP to fetch actual source files:
- For each riscv64 source file identified in the search phase, use mcp__github__get_file_contents to fetch its actual content
- Count actual lines. Are there TODO/FIXME/stub/not implemented comments?
- Use mcp__github__search_code with query="#ifdef __riscv repo:${ghOwner}/${ghRepo}" to find architecture guards
- Compare: how many amd64-specific files exist vs arm64 vs riscv64? List them.
` : `
Use WebFetch to fetch the content of key riscv64 source files identified in the search phase.
`}

Final verdict: rate each arch-specific component as: full (hand-tuned), partial (C intrinsics), scalar (C fallback), or missing.`, {label: `${proj.name}:verify-arch`, phase: 'Verify'})

const validVerifications = [v1, v2, v3].filter(Boolean)
log(`Verify phase complete: ${validVerifications.join('').length} chars`)

const fullContext = allFindings + '\n\n══════ VERIFICATIONS ══════\n\n' + validVerifications.join('\n\n═══ VERIFY BOUNDARY ═══\n\n')

// ── Phase 4: Synthesize ───────────────────────────────────────────────────
phase('Synthesize')

// Read the existing report from disk via an agent (this script itself has no filesystem
// access). A dedicated agent for this -- rather than folding a Read instruction into the
// deps-extraction or synthesize prompts below -- keeps those prompts' own tool-use rules
// (deps-extraction greps the registry; synthesize is text-only, see rule 5 below) unambiguous.
let existingReport = null
if (existingReportPath) {
  log(`Reading existing report for ${proj.name} from ${existingReportPath} ...`)
  existingReport = await agent(`Read the file at ${existingReportPath} using the Read tool and return its COMPLETE, VERBATIM content as your final text output. Do not summarize, truncate, paraphrase, or modify it in any way -- your entire response must be the file's exact content.

Do NOT use the Edit, Write, or NotebookEdit tools, or any Bash command that modifies a file, on ${existingReportPath} or any other file. This is a read-only task: read the file and return its text. The report will be regenerated and written back to this same path later by the calling process, not by you -- editing it now would be immediately overwritten and would only corrupt intermediate state.`, {label: `${proj.name}:read-existing`, phase: 'Synthesize', bounded: false})
}
const existingReportBlock = existingReport
  ? '\n\n══════ EXISTING REPORT (prior content -- much of this is still accurate; cross-check each claim against the live findings above: keep what still holds, correct or update what the live findings contradict or supersede, drop what is now stale) ══════\n\n' + existingReport
  : ''

log(`Extracting structured dependency list for ${proj.name} ...`)
const depsExtracted = await agent(`From the research findings below, list ONLY "${proj.name}"'s DIRECT dependencies (not transitive/indirect ones -- do not recurse) that matter for riscv64 readiness: build tools, libraries, or runtimes it links against, requires to build, or requires to run its test suite. Omit purely-documentation tooling (e.g. Doxygen) and platform-neutral dependencies with no bearing on riscv64 readiness.

For each dependency:
- "name": its commonly-known project name, UNLESS it is found in the registry (see below), in which case use EXACTLY that registry entry's name: spelling.
- "relation": exactly one of build-dependency, test-dependency, runtime-dependency. A dependency that is linked (statically or dynamically, or dlopen'd) at build time so that its code executes when the software actually runs is a runtime-dependency -- linking happening at build time does NOT make it a build-dependency (e.g. FFmpeg+libx264, PyTorch+OpenBLAS are both runtime-dependency, not build-dependency). Reserve build-dependency for tooling that contributes no code to the runtime artifact: compilers/toolchains, build-system generators (CMake, Meson, Autoconf, Ninja, Bazel), code/parser generators (Bison, Flex, protoc codegen, SWIG), doc generators (Doxygen, Sphinx). Reserve test-dependency for dependencies used only to build/run the test suite (GoogleTest, Catch2, pytest) that are never linked into the production runtime artifact.
- "criticality": critical or optional.
- "foundInRegistry": ${registryPath ? `for EACH candidate dependency, use the Grep tool on ${registryPath} to search for "name: <candidate>" (and any common alias/spelling) case-insensitively, and also check for it under a "synonyms:" list on a nearby entry. Set true and use that entry's exact "name:" spelling if found; set false otherwise.` : 'no registry file was provided -- set false for every dependency.'}
- "repo"/"home": only when foundInRegistry is false and you know its source repository or homepage URL from the findings below.

${existingReport ? 'The existing report (included in the findings below, in the EXISTING REPORT block) may already name some of these dependencies -- treat that as a starting point to cross-check, not a ceiling; add any the live findings reveal that it missed, and drop any it named that no longer apply.' : ''}

Do NOT use the Edit, Write, or NotebookEdit tools, or any Bash command that modifies a file, on ${registryPath || 'projects.yml'} or any other file -- Grep/Read it only, never write to it. Registry entries for any dependency not yet listed there are added later by the calling process, not by you.

Findings:
${fullContext.substring(0, 30000)}${existingReportBlock}`, { schema: DEPENDENCY_SCHEMA, label: `${proj.name}:deps-structured`, phase: 'Synthesize' })

const directDeps = (depsExtracted && depsExtracted.dependencies) || []
const newRegistryEntries = directDeps.filter(d => !d.foundInRegistry).map(d => ({ name: d.name, repo: d.repo || null, home: d.home || null }))
const dependencies = directDeps.map(d => ({ name: d.name, relation: d.relation, criticality: d.criticality }))
const dependencyList = dependencies.map(d => `${d.name} (${d.relation}, ${d.criticality})`).join('; ') || 'none identified'

// Structured readiness-color record -- computed by its OWN agent (which is free to invoke the
// /project-color-coding skill and other tools) rather than inline within the final synthesize
// agent below. The synthesize agent's contract is "your final text output IS the report, call
// no tools" (rule 5) -- asking it to also invoke a skill mid-turn is exactly the kind of
// contradiction that previously caused it to return the skill's raw output as its entire
// "report" instead of continuing to write the full document. Splitting this out, the same way
// deps-structured and read-existing already are, removes the ambiguity entirely.
const COLOR_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    color: { type: 'string', enum: ['green', 'blue', 'yellow', 'orange', 'red', 'grey'] },
    color_case: { type: 'string', description: 'the named case from the color model that applies, e.g. clean-distro-build' },
    release_provider: { type: 'string', enum: ['upstream', 'RISE', 'distro', 'third-party', 'none'] },
    is_optimization_purpose: { type: 'boolean', description: 'true if this project\'s stated value proposition is RISC-V-specific performance (a SIMD/compression/crypto/numerics library etc.)' },
    optimization_gap: { type: 'string', description: 'full, partial, minimal, or absent -- ONLY when is_optimization_purpose is true; otherwise "N/A"' },
    justification: { type: 'string', description: '1-3 sentences with links to the primary source' },
    pending_work: { type: 'string', description: 'open PRs, RISE involvement, or other pending work that could change the grade; empty string if none' },
  },
  required: ['color', 'color_case', 'release_provider', 'is_optimization_purpose', 'optimization_gap', 'justification', 'pending_work'],
}

log(`Grading RISC-V readiness color for ${proj.name} ...`)
const colorGrade = await agent(`Invoke the /project-color-coding skill on "${proj.name}" (repository: ${proj.repo}, homepage: ${proj.home}) to determine its RISC-V readiness color. That skill is the authoritative source for the color model and decision rules -- use it, do not re-derive the grade yourself. Base it on the research findings below; do not perform new research beyond what's already here.

Findings:
${fullContext.substring(0, 60000)}${existingReportBlock}`, { schema: COLOR_SCHEMA, label: `${proj.name}:color-grade`, phase: 'Synthesize' })

const grade = colorGrade || { color: 'grey', color_case: 'insufficient data', release_provider: 'none', is_optimization_purpose: false, optimization_gap: 'N/A', justification: 'Data not available: color-grading agent returned no result.', pending_work: '' }
const readinessSummary = `Color: ${grade.color} (${grade.color_case})
Release provider: ${grade.release_provider}
Optimization-purpose project: ${grade.is_optimization_purpose ? 'yes' : 'no'}${grade.is_optimization_purpose ? `\nOptimization level: ${grade.optimization_gap}` : ''}
Justification: ${grade.justification}
Pending work that could change the grade: ${grade.pending_work || 'none identified'}`

log(`Synthesizing report for ${proj.name} (${fullContext.length} chars of findings) ...`)

const synthesisPrompt = `You are a highly technical, principal software engineer writing a fact-based assessment for engineering leadership at a chip company evaluating RISC-V investment. Write with precision. No hedging, no marketing language, no filler.

CRITICAL RULES:
1. Base EVERY factual claim on the research findings below (the LIVE RESEARCH FINDINGS, and, if present, the EXISTING REPORT). If findings do not contain data for something, write: "Data not available: [describe what was searched]."
2. Do NOT use training knowledge to fill gaps. Do NOT invent PR numbers, dates, or benchmark figures.
3. Where findings are contradictory, cite both and note the discrepancy.
4. Mark any claim from only one source as [NEEDS VERIFICATION].
5. Your final text output is only the requested report slice. Do NOT call any tools, including the Skill tool -- everything you need, including the readiness grade, is already given to you below.
6. Section 10 (Ecosystem Status) -- include only if the project has a significant ecosystem of packages, plugins, or extensions that must also be enabled on riscv64 (e.g., Python packages, npm packages, Kubernetes operators, Maven JARs). Skip it for system libraries, runtimes, and standalone tools that have no dependent package ecosystem.
7. Section 13 (Readiness Assessment) -- the READINESS GRADE below was already computed by the /project-color-coding skill; do not invoke it or any other skill yourself. Write its color/release_provider/optimization_level values into the YAML frontmatter color: field, the **Readiness:** header field, and (for optimization-purpose projects only) the **Optimization level:** header field. Then write Section 13 using its justification and pending-work notes.
8. Section 9 (Dependencies) -- its table MUST include every dependency listed below under "Direct dependencies", using that EXACT name (do not rename or omit one), plus any additional indirect/recursed dependencies found via research. Do NOT write a "dependencies:" key into the YAML frontmatter yourself, even if the EXISTING REPORT block below has one -- it is spliced in automatically after you finish, from the exact list given below, not from anything you write. Writing your own would create a duplicate key. Section 9's prose table is the only place this list appears in your own output.
${existingReport ? `9. This is a full rewrite of an existing report, reproduced below in the EXISTING REPORT block. Merge it with the LIVE RESEARCH FINDINGS into ONE standalone, cohesive report: keep whatever information from the existing report the live findings do not contradict, correct or replace anything the live findings show has changed, and add whatever new information the live findings reveal that the existing report lacked. Write it exactly as you would a brand-new report written today -- do NOT mention "the previous version", "previously reported", "this report has been updated", "no longer the case", a change log, or any other language that references the fact that an earlier version exists. There is no Updates/changelog section in this report format -- never add one.` : ''}

READINESS GRADE (already computed by the /project-color-coding skill -- see rule 7; transcribe these values, do not re-derive or second-guess them):
${readinessSummary}

Project: ${proj.name}
Repository: ${proj.repo}
Homepage: ${proj.home}
Direct dependencies (must all appear in Section 9, using these exact names -- see rule 8): ${dependencyList}

LIVE RESEARCH FINDINGS (${fullContext.length} chars -- use these, plus the EXISTING REPORT block below if present, as your only sources of facts):
${fullContext.substring(0, 90000)}
${existingReportBlock}

Write only the OUTPUT SLICE requested after this template. Formatting rules:
- Latin-1 characters only, no em-dashes (use hyphen or comma)
- Every URL as a Markdown link [text](url), never bare URLs
- Use the simplest Markdown formatting
- Omit Section 10 entirely if the project has no significant package ecosystem
- Do NOT write a YAML frontmatter block (no "---" fences, no title:/color:/dependencies: lines) or horizontal-rule separators. The calling process builds the frontmatter and joins the slices deterministically.

# ${proj.name}

**Author:** ${reportAuthor}<br/>
**Date:** ${reportDate}<br/>
**Readiness:** [color]<br/>
[**Optimization level:** full|partial|minimal|absent   ← include ONLY for optimization-purpose projects; omit entirely otherwise]<br/>
**Scope:** RISC-V (riscv64/linux) support status for ${proj.name}<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Technical description, governance, corporate sponsors, community culture on new ports.

## 2. Port History and Upstreaming Timeline

Milestone table (Date | Event | Source), key contributors with orgs, is it fully upstream?

## 3. Upstream Support Tier

Formal tier policy, evidence (CI, release-blocking, official binaries).
Comparison table: amd64 vs arm64 vs riscv64.

## 4. Technical Architecture and RISC-V-Specific Subsystems

Architecture-specific components (JIT, SIMD, crypto, assembly, GC barriers).
For each: does riscv64 implementation exist, which ISA extensions, quality (hand-tuned/intrinsics/scalar/missing)?
Comparison table per component: amd64 vs arm64 vs riscv64.

## 5. Build System, Cross-Compilation, and Toolchain

Exact build commands, required toolchain versions and WHY, QEMU usage, known build failures.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

Feature matrix table. Functional gaps (can't do X at all). Performance gaps (delta from missing SIMD).
Security hardening gaps. NaN / floating-point semantics issues.

## 7. CI/CD Infrastructure

Does riscv64 CI exist? Read actual CI YAML files. RISE runners? Hardware used?
Comparison table: amd64 vs arm64 vs riscv64.

## 8. Distribution and Release Status

Official binaries for riscv64? PyPI, npm, Maven, OCI? Ubuntu/Debian/Fedora/Arch packages?
What must a user do to get a working binary?

## 9. Dependencies

Summary table (name | role | riscv64 build | riscv64 test | riscv64 release | community).
Deep-dive on dependencies with JIT, SIMD, crypto, or numerics. Recurse 2-3 levels for critical deps.

## 10. Ecosystem Status

(Include ONLY if the project has a significant dependent package ecosystem.)
Ecosystem size, riscv64 coverage fraction, RISE wheel builder coverage, shared infrastructure.

## 11. Known Bugs and Active Issues

Table: ID | title | status | severity | notes. Highlight correctness bugs separately.

## 12. Objections and Upstream Blockers

Stated objections, technical blockers, organizational blockers, acceptance probability.

## 13. Readiness Assessment

Use the READINESS GRADE given above -- already computed by the /project-color-coding skill; do not invoke it or any other tool yourself. The color here must match the header **Readiness:** field and the frontmatter \`color:\` field.

- **Color:** [color] ([color_case]) -- from the READINESS GRADE given above
- **Release provider:** [upstream | RISE | distro | third-party | none] -- from the READINESS GRADE given above
- For optimization-purpose projects only: specific operations lacking RISC-V implementations, ISA extensions that would close the gap, optimization level (full/partial/minimal/absent).
- Justification from the READINESS GRADE given above (1-3 sentences with links to primary source).
- Any pending work (open PRs, RISE involvement) that could change the grade.

## 14. Investment Analysis

Before sizing: check what RISE has already done or funded. Do not size work already covered.

### 14.1 Functional Enablement
### 14.2 Performance Optimization
### 14.3 CI/CD Infrastructure
### 14.4 Ecosystem Enablement
### 14.5 Summary Table
| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | ... | ... | ... | Critical/High/Medium/Low |

## 15. References

Complete list of every source cited. Format: [descriptive text](URL).`

const synthesisPart1Path = '/tmp/gh-aw/agent/synthesis-01-05.md'
const synthesisPart2Path = '/tmp/gh-aw/agent/synthesis-06-10.md'
const synthesisPart3Path = '/tmp/gh-aw/agent/synthesis-11-15.md'
const assembledReportPath = proj.reportBodyPath || '/tmp/gh-aw/agent/report-body.md'

const synthesisPart1 = await agent(synthesisPrompt + `

OUTPUT SLICE: Write only the report heading, metadata header, and Sections 1 through 5. Start with "# ${proj.name}" and end after Section 5.`, {label: `${proj.name}:synthesize-01-05`, phase: 'Synthesize', output: synthesisPart1Path})
const synthesisPart2 = await agent(synthesisPrompt + `

OUTPUT SLICE: Write only Sections 6 through 10. Start with "## 6." and end after Section 10, or after Section 9 when Section 10 does not apply. Do not repeat the report heading or metadata header.`, {label: `${proj.name}:synthesize-06-10`, phase: 'Synthesize', output: synthesisPart2Path})
const synthesisPart3 = await agent(synthesisPrompt + `

OUTPUT SLICE: Write only Sections 11 through 15. Start with "## 11." and end after Section 15. Do not repeat the report heading or metadata header.`, {label: `${proj.name}:synthesize-11-15`, phase: 'Synthesize', output: synthesisPart3Path})

if (!synthesisPart1 || !synthesisPart2 || !synthesisPart3) {
  return [{ name: proj.name, status: 'FAILED', reason: 'One or more synthesize slices returned no report text.' }]
}

const REPORT_ASSEMBLY_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    reportChars: { type: 'integer', minimum: 1 },
  },
  required: ['reportChars'],
}
const assembly = await agent(`Use the Bash tool exactly once to concatenate the three report slices and count the result:

{ cat '${synthesisPart1Path}'; printf '\\n\\n'; cat '${synthesisPart2Path}'; printf '\\n\\n'; cat '${synthesisPart3Path}'; } > '${assembledReportPath}' && wc -c < '${assembledReportPath}'

Do not print or rewrite the report content. Return reportChars as the integer printed by wc.`, {schema: REPORT_ASSEMBLY_SCHEMA, label: `${proj.name}:assemble-report`, phase: 'Synthesize', bounded: false})

const report = [synthesisPart1, synthesisPart2, synthesisPart3].join('\n\n')
if (!assembly || !report) {
  return [{ name: proj.name, status: 'FAILED', reason: 'The synthesize slices could not be assembled.' }]
}

// Splice the resolved, registry-canonical dependencies (extracted at the start of this phase)
// into the frontmatter deterministically, rather than trusting the synthesize agent above to
// transcribe them verbatim -- this is what guarantees dependencies: name: always matches a
// projects.yml entry, the hard requirement the build-time generator enforces
// (_plugins/dependency_graph_generator.rb).
const depsYaml = dependencies.length
  ? 'dependencies:\n' + dependencies.map(d =>
      `  - name: ${d.name}\n    relation: ${d.relation}\n    criticality: ${d.criticality}\n`
    ).join('')
  : ''
// The synthesize agent's own attempt at frontmatter has proven unreliable in practice --
// observed failures include: omitting it entirely (starting straight at "# Title"), writing
// it with a duplicated `dependencies:` key (often from copying the EXISTING REPORT's
// frontmatter verbatim during a refresh), wrapping it in a stray markdown code fence, and
// prepending a stray heading or horizontal rule before or instead of it. Rather than add an
// ever-growing list of regex repairs for each new shape this takes, don't parse or trust any
// of it: discard everything before the report's actual content (its "# ProjectName" H1,
// which the prompt above tells the agent its output starts with, and which every sample seen
// so far does in fact include) and build the entire frontmatter fresh from data already
// computed in this script.
const h1Start = report.search(/^#\s/m)
const reportBody = h1Start > 0 ? report.slice(h1Start) : report
// `categories:` is a real Jekyll taxonomy field some existing reports carry, but it isn't
// part of this workflow's own template (project-report.md's header block never mentions it)
// -- so there's nothing in this script computing it. Best-effort recovery: if the agent's
// (discarded) frontmatter attempt happened to include one, anywhere in the raw text, keep it.
const categoriesMatch = report.match(/^categories:\n(?:[ \t]+-.*\n?)+/m)
const categoriesYaml = categoriesMatch ? categoriesMatch[0] : ''
const frontmatter = `---\ntitle: ${proj.name}\nparent: Project Reports\n${categoriesYaml}color: ${grade.color}\n${depsYaml}---\n\n{% include dependency-graph.html slug="dependencies" subset="${slug}" %}\n\n`
let finalReport = frontmatter + reportBody

// With proj.reportBodyPath set, the runtime has saved the synthesize step's raw output to that
// file. Return the frontmatter and the path instead of the full text, so the caller can assemble
// the report with a shell command (frontmatter, then the body file from its first "# " heading)
// without copying tens of kilobytes of text through a model.
if (proj.reportBodyPath) {
  return [{
    name: proj.name,
    file: `project-reports/${slug}.md`,
    frontmatter: frontmatter,
    bodyPath: proj.reportBodyPath,
    reportChars: finalReport.length,
    totalChars: fullContext.length,
    new_registry_entries: newRegistryEntries,
  }]
}

return [{
  name: proj.name,
  file: `project-reports/${slug}.md`,
  report: finalReport,
  totalChars: fullContext.length,
  new_registry_entries: newRegistryEntries,
}]
