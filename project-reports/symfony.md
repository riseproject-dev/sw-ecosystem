---
title: Symfony
parent: Project Reports
color: green
dependencies:
  - name: PHP
    relation: runtime-dependency
    criticality: critical
  - name: libxml2
    relation: runtime-dependency
    criticality: critical
  - name: ICU
    relation: runtime-dependency
    criticality: optional
  - name: OpenSSL
    relation: runtime-dependency
    criticality: optional
  - name: libsodium
    relation: runtime-dependency
    criticality: optional
  - name: zlib
    relation: runtime-dependency
    criticality: optional
  - name: brotli
    relation: runtime-dependency
    criticality: optional
  - name: zstd
    relation: runtime-dependency
    criticality: optional
  - name: PCRE2
    relation: runtime-dependency
    criticality: critical
  - name: libcurl
    relation: runtime-dependency
    criticality: optional
  - name: Redis
    relation: runtime-dependency
    criticality: optional
  - name: Valkey
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="symfony" %}

# Symfony

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** green<br/>
**Scope:** RISC-V (riscv64/linux) support status for Symfony<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Symfony is a pure PHP framework and component library ([symfony/symfony](https://github.com/symfony/symfony), [symfony.com](https://symfony.com/)). Its composer.json requires only `php >=8.4.1` and `ext-xml`, and declares conflicts with `ext-psr <1.1|>=2`, `ext-redis <6.1` and `ext-relay <0.12.1`. A scan of the shallow clone at HEAD 253d8aba (2026-11-30) found no .c, .h, .S, .rs or .go files, no CMake or configure build, and no JIT or SIMD code. Its riscv64 behavior is therefore inherited from the PHP runtime and from the optional native PHP extensions it uses.

Governance:
- No foundation. The trademark is owned by Symfony SAS and the project is "sponsored by SensioLabs" (symfony.com footer).
- License: MIT.
- Benevolent-dictator Core Team model. Project Leader Fabien Potencier elects members, merges in all repositories and is release manager for every version. A Mergers Team merges into symfony/symfony; a change needs at least two Mergers +1 votes and no Core -1. Members are described as unpaid volunteers ([Core Team](https://symfony.com/doc/current/contributing/code/core_team.html)).
- Top committers by git shortlog: Fabien Potencier 27120, Nicolas Grekas 25547, Christian Flothmann 4140, Alexander M. Turek 2039, Robin Chalas 1443. About 25 of the last 30 commits (2026-11-30 to 2026-12-01) are by Nicolas Grekas.
- Employers of the maintainers are not stated in the repository or on symfony.com and were not verified.
- Community stance on new ports: no RISC-V or port-related statements were found, and there is no documented policy. No evidence of hostility or interest was found.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| (none) | No upstream riscv64 milestone exists | See below |

- No riscv commit was found. `git log -i -E --grep=risc` and `git log -S'riscv'` on a clone deepened to 1000 commits returned nothing relevant. The one "risc" hit is an unrelated 2018 Lock fix (f9414a8e818, 2018-11-24).
- Caveat: the history was searched only to depth 1000 and the clone is still shallow, so older history is not proven clean [NEEDS VERIFICATION].
- Key contributors with riscv64 work: none.
- Is it fully upstream? No port is needed, since there is no architecture-specific code. Distros package the noarch PHP code for riscv64 (see section 8).

## 3. Upstream Support Tier

- No formal tier policy exists. The repository has no PLATFORMS.md, SUPPORT.md, MAINTAINERS or OWNERS file, and symfony.com mentions no CPU architectures. The only stated platform support is that the Symfony CLI executable "supports Linux, macOS, and Windows".
- Release artifacts are source-only tags distributed through Composer/Packagist. Data not available: the list of GitHub release assets [NEEDS VERIFICATION].

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Upstream CI | Yes (11 workflows on x86_64 runners) | No | No |
| Official binaries | None (source only) | None | None |
| Tier policy | None | None | None |
| Runs by construction (pure PHP) | Yes | Yes | Yes, given a riscv64 PHP >= 8.4.1 |

## 4. Technical Architecture and RISC-V-Specific Subsystems

No architecture-specific code exists in the repository (HEAD 253d8aba):
- Files matching riscv, risc-v or riscv64 (case-insensitive): 0.
- Files matching aarch64, arm64 or amd64: 0.
- Native sources (.c, .h, .S, .rs, .go): 0.
- `#ifdef __` architecture guards: 0.
- Five files mention x86_64, all test fixtures or comments (Mailgun webhook JSON user-agent strings, a comment in HttpClientTestCase.php, a Redis test string).
- `src/Symfony/Component/VarDumper/Caster/FFICaster.php` only casts PHP FFI objects for dumping and has no architecture branches.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Symfony PHP code | Complete | Complete | Complete (architecture-independent) |
| JIT, SIMD, assembly, intrinsics | None in repo | None in repo | None in repo |
| PHP runtime and extensions | Outside this repo | Outside this repo | Not verified, see section 9 |

## 5. Build System, Cross-Compilation, and Toolchain

- No build is required. README.md points to Composer for installation. No BUILDING.md, CMakeLists.txt, Dockerfile.riscv64 or cross-compilation docs exist.
- Two Makefiles exist (`src/Symfony/Component/Emoji/Resources/bin/Makefile` and the WebProfilerBundle Mermaid Makefile), both unrelated to riscv64.
- Two Dockerfiles exist (`src/Symfony/Component/Console/Tests/shell-completion/Dockerfile` and `.oss-scanner/Dockerfile`). Both use `php:8.4-cli-*` base images and contain no riscv64 or QEMU content.
- Runtime requirement: PHP >= 8.4.1 and Composer on riscv64. Requirements are documented at [Symfony setup](https://symfony.com/doc/current/setup.html#technical-requirements) (not verified).
- QEMU usage: none. No known build failures.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

- Functional gaps in Symfony code: none identified. Symfony code is architecture-independent.
- Performance gaps: no benchmark data was found. GitHub issue searches for "riscv64 performance" returned 0. Data not available: Symfony benchmarks on riscv64 versus arm64 or amd64.
- Security hardening gaps: none identified in Symfony code. The native extensions it uses (OpenSSL, libsodium) are separate projects.
- NaN and floating-point semantics: no riscv-specific issues found (search "riscv nan floating repo:symfony/symfony is:issue" returned 0).
- Optional extensions used by CI (amqp, apcu, brotli, igbinary, intl, mbstring, memcached, mongodb, redis, relay, zstd per `unit-tests.yml`): their riscv64 status was not assessed. Tests for absent extensions skip.

## 7. CI/CD Infrastructure

Eleven workflows exist in `.github/workflows`: fabbot, integration-tests, intl-data-tests, json-schema, package-tests, phpunit-bridge, shell-completion-tests, static-analysis, unit-tests, windows, zizmor. Runners are ubuntu-24.04, ubuntu-latest and windows-2022. Matrices vary PHP version (8.4 to 8.7), extensions and dependency mode, not architecture. There is no QEMU or binfmt use in `.github`, and no GitLab, Jenkins, Cirrus, Travis, AppVeyor, Azure or CircleCI config at the repo root. The full text and triggers of every workflow were not read.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| GitHub-hosted runner | Yes | No | No |
| QEMU emulation | No | No | No |
| RISE riscv runner (`ubuntu-24.04-riscv`) | No | n/a | None found |

RISE involvement: none found. The RISE feed (latest 10 posts, 2026-07-27 to 2026-11-23) and the [RISE members page](https://riseproject.dev/members/) do not mention Symfony or PHP, and a search for "Symfony org:riseproject-dev" returned 0 repositories. The wheel builder lists Python packages only.

## 8. Distribution and Release Status

- Upstream: source-only tags via Composer/Packagist. No upstream riscv64 binaries.
- PyPI: no project named "symfony" on PyPI, and the RISE wheel index has no such entry. Not applicable.
- Ubuntu resolute (26.04) riscv64: php-symfony-console 7.4.7+dfsg-1ubuntu1 verified as Published on Launchpad (getPublishedBinaries).
- Older Ubuntu riscv64 builds (listings not verified) [NEEDS VERIFICATION]: [php-symfony-console 5.4.4+dfsg-1ubuntu8 (kinetic)](https://blueprints.launchpad.net/ubuntu/kinetic/riscv64/php-symfony-console/5.4.4+dfsg-1ubuntu8), [php-symfony-discord-notifier 5.4.4+dfsg-1ubuntu7 (jammy)](https://launchpad.net/ubuntu/jammy/riscv64/php-symfony-discord-notifier/5.4.4+dfsg-1ubuntu7), [php-symfony-contracts 3.5.0-2 (oracular)](https://bugs.launchpad.net/ubuntu/oracular/riscv64/php-symfony-contracts/3.5.0-2).
- Gentoo: [dev-php/symfony-filesystem](https://packages.gentoo.org/package/dev-php/symfony-filesystem) carries a riscv keyword, listed as unstable [NEEDS VERIFICATION].
- Arch Linux RISC-V (archriscv.felixc.at): no symfony packages were found in its package index, which is weak evidence [NEEDS VERIFICATION].
- To get a working install: install a riscv64 PHP >= 8.4.1 and Composer, then `composer require` Symfony components, or use the distro noarch packages.

## 9. Dependencies

Data not available: riscv64 dependency status for the native libraries. Status cells are "Not verified" unless stated.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| PHP | Language runtime (critical); opcache JIT (DynASM/IR) is the only JIT | Not verified | Not verified | Not verified | No php.md report exists; riscv64 JIT status unknown [NEEDS VERIFICATION] |
| libxml2 | XML parsing for ext-xml and ext-dom (critical) | Not verified | Not verified | Not verified | See project-reports/libxml2.md |
| ICU | Intl component, ext-intl, polyfill-intl-icu (optional) | Not verified | Not verified | Not verified | See project-reports/icu.md (yellow, 2026-09-30) |
| OpenSSL | Crypto for HttpClient, Mailer, Security (optional) | Not verified | Not verified | Not verified | See project-reports/openssl.md |
| libsodium | PHP sodium ext, PasswordHasher (optional) | Not verified | Not verified | Not verified | In projects.yml; no libsodium.md report |
| zlib | Compression for HttpClient and Cache (optional) | Not verified | Not verified | Not verified | See project-reports/zlib.md |
| brotli | Compression for HttpClient (optional) | Not verified | Not verified | Not verified | See project-reports/brotli.md |
| zstd | Compression (optional) | Not verified | Not verified | Not verified | See project-reports/zstd.md |
| PCRE2 | Regex engine in PHP, with optional PCRE JIT (critical) | Not verified | Not verified | Not verified | See project-reports/pcre2.md; riscv64 JIT backend not verified |
| libcurl | HTTP transport via ext-curl (optional) | Not verified | Not verified | Not verified | See project-reports/libcurl.md |
| Redis | Cache, Messenger, Session backend via ext-redis and ext-relay (optional) | Not verified | Not verified | Not verified | See project-reports/redis.md |
| Valkey | Redis-compatible backend (optional) | Not verified | Not verified | Not verified | See project-reports/valkey.md |

Indirect and pure-PHP dependencies from composer.json: doctrine/event-manager, doctrine/persistence, twig/twig, psr/* interfaces and symfony/polyfill-* packages. These are pure PHP and architecture-independent by construction, not individually verified. Dev-only requirements (amphp/*, async-aws/*, doctrine/dbal, doctrine/orm, league/*, revolt/event-loop) are likewise pure PHP.

The only critical native risk is the PHP runtime (including opcache JIT and PCRE) plus libxml2. Data not available: riscv64 status of PHP [NEEDS VERIFICATION].

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| (none) | No riscv64 issues or PRs in symfony/symfony | n/a | n/a | Searches for riscv, riscv64 and risc-v as issues and PRs returned total_count 0 |

- Also 0 for "riscv64 repo:symfony/symfony-docs is:issue" and for a commit search. The [public issue search](https://github.com/symfony/symfony/issues?q=riscv) showed no results.
- Caveat: the zero counts for some other issue and PR queries are not independently verified [NEEDS VERIFICATION]. The public issue page check covered issues only.
- Correctness bugs: none found.

## 12. Objections and Upstream Blockers

- Stated objections: none found.
- Technical blockers: none in Symfony. Any blocker would be in PHP or its extensions, which was not assessed.
- Organizational blockers: none found. Governance is a core team with a project leader; no port policy exists.
- Acceptance probability: not applicable, since no upstream patch is needed.

## 13. Readiness Assessment

- **Color:** green (Step 0, architecture-independent shortcut)
- **Release provider:** upstream
- Optimization-purpose project: no.
- Justification: Symfony is pure PHP (composer.json requires only php >=8.4.1 and ext-xml) with no .c/.h/.S/.rs/.go sources, no arch-specific code and no compiled artifacts, so it runs on riscv64 by construction and inherits riscv64 from the PHP runtime (see [symfony/symfony](https://github.com/symfony/symfony) at HEAD 253d8aba, 2026-11-30). Upstream releases are source-only tags distributed via Composer/Packagist, and distros ship riscv64 builds of the noarch packages, for example Ubuntu resolute php-symfony-console 7.4.7+dfsg-1ubuntu1 (Launchpad API, 2026-12-04). Upstream CI is x86_64-only (11 workflows), which Step 0 does not penalize. Confidence is high on architecture independence and medium overall because some repository data and the dependency status are not verified.
- Pending work that could change the grade: none upstream. No riscv64 issues, PRs, tracking issue or RISE involvement were found. The effective dependency is the PHP runtime (>= 8.4.1, including opcache JIT) and optional native extensions (intl/ICU, libxml2, OpenSSL, libsodium, redis), whose riscv64 status was not verified here and is graded separately. Git history was searched only to depth 1000.

## 14. Investment Analysis

RISE has done or funded no Symfony work (no blog posts, repositories or runner use found), so nothing is double-counted. Effort figures below are estimates, not derived from research findings [NEEDS VERIFICATION].

### 14.1 Functional Enablement

No Symfony code changes are needed. Enablement depends on a working riscv64 PHP >= 8.4.1 and the extensions in section 9, graded in their own reports.

### 14.2 Performance Optimization

No Symfony-specific work. Performance depends on the PHP opcache JIT and PCRE JIT riscv64 status, which is not verified. No benchmark data exists.

### 14.3 CI/CD Infrastructure

Upstream CI is x86_64 only. A riscv64 job could use the RISE runner label `ubuntu-24.04-riscv`, but the need is low since the code is architecture-independent.

### 14.4 Ecosystem Enablement

Dependent PHP packages are pure PHP and follow the PHP runtime. Native extensions are tracked in their own reports.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Verify riscv64 PHP >= 8.4.1 plus Composer run the Symfony test suite | 1-2 | RISE or distro | Medium |
| Functional | Verify native extension coverage (libxml2, intl, openssl, sodium, curl, redis) | 1-2 | RISE | Medium |
| CI/CD | Optional riscv64 smoke job on RISE runner | 1 | Upstream or RISE | Low |
| Performance | Benchmark Symfony on riscv64 versus arm64 | 1-2 | RISE | Low |

## 15. References

- [symfony/symfony repository](https://github.com/symfony/symfony) (HEAD 253d8aba, 2026-11-30)
- [Symfony homepage](https://symfony.com/)
- [Symfony Core Team documentation](https://symfony.com/doc/current/contributing/code/core_team.html)
- [Symfony setup and technical requirements](https://symfony.com/doc/current/setup.html#technical-requirements)
- [GitHub issue search for riscv in symfony/symfony](https://github.com/symfony/symfony/issues?q=riscv)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog feed](https://riseproject.dev/feed/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [Ubuntu Launchpad php-symfony-console riscv64 (kinetic)](https://blueprints.launchpad.net/ubuntu/kinetic/riscv64/php-symfony-console/5.4.4+dfsg-1ubuntu8)
- [Ubuntu Launchpad php-symfony-discord-notifier riscv64 (jammy)](https://launchpad.net/ubuntu/jammy/riscv64/php-symfony-discord-notifier/5.4.4+dfsg-1ubuntu7)
- [Ubuntu Launchpad php-symfony-contracts riscv64 (oracular)](https://bugs.launchpad.net/ubuntu/oracular/riscv64/php-symfony-contracts/3.5.0-2)
- [Gentoo dev-php/symfony-filesystem](https://packages.gentoo.org/package/dev-php/symfony-filesystem)
