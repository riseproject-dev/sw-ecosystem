---
title: Django
parent: Project Reports
color: green
dependencies:
  - name: Python
    relation: runtime-dependency
    criticality: critical
  - name: setuptools
    relation: build-dependency
    criticality: critical
  - name: asgiref
    relation: runtime-dependency
    criticality: critical
  - name: sqlparse
    relation: runtime-dependency
    criticality: critical
  - name: argon2-cffi
    relation: runtime-dependency
    criticality: optional
  - name: bcrypt
    relation: runtime-dependency
    criticality: optional
  - name: psycopg
    relation: runtime-dependency
    criticality: optional
  - name: mysqlclient
    relation: runtime-dependency
    criticality: optional
  - name: python-oracledb
    relation: runtime-dependency
    criticality: optional
  - name: Pillow
    relation: runtime-dependency
    criticality: optional
  - name: NumPy
    relation: test-dependency
    criticality: optional
  - name: PyYAML
    relation: test-dependency
    criticality: optional
  - name: pylibmc
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="django" %}

# Django

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** green (release provider: upstream)<br/>
**Scope:** RISC-V (riscv64/linux) support status for Django<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Django is a pure-Python web framework ([repository](https://github.com/django/django), [homepage](https://www.djangoproject.com/)). The top-level tree is django, docs, extras, js_tests, scripts and tests. A local clone at commit 2bf4618 (2026-12-04) contains 2943 .py files and zero .c, .h, .S, .asm, .rs or .pyx files. There is no JIT, SIMD or crypto code of its own. Build metadata in pyproject.toml: build-backend setuptools.build_meta, requires-python >= 3.12, classifiers "Operating System :: OS Independent".

Governance: the Django Software Foundation (DSF) is an independent 501(c)(3) non-profit and holds the "Django" trademark; the Django Project itself is not a legal entity ([DSF foundation page](https://www.djangoproject.com/foundation/), docs/internals/organization.txt). The project is run by volunteers: a steering council, Mergers, Releasers, a triage and review team and a security team (DEP 10 governance). Major changes go through the DEP process and a steering council vote. The DSF funds Django Fellows (paid Mergers). The 2026 DSF officers listed are Jeff Triplett (President), Abigail Afi Gbadago (VP), Priya Pahwa (Secretary) and Ryan Cheley (Treasurer). The repository has no MAINTAINERS, OWNERS or CODEOWNERS file, and no PLATFORMS.md or SUPPORT.md.

License: BSD 3-clause ("Copyright (c) Django Software Foundation and individual contributors"), plus LICENSE.python in the repository.

Corporate sponsors of the DSF (per the foundation page): Sentry, Oracle, JetBrains, Kraken Tech, PostHog, BlockBee, Caktus Group, SerpApi, ohne-makler, Six Feet Up. These are foundation sponsors; employers of individual committers were not established. Top authors in the most recent 3000 commits: Jacob Walls 393, Mariusz Felisiak 247, Natalia 216, Sarah Boyce 203, Simon Charette 135.

Community stance on new ports: no statement found in the repository or docs. No riscv issues or PRs exist on GitHub, so no reaction could be observed. Django is not a RISE member per the [RISE members page](https://riseproject.dev/members/) listing (no Django entry).

## 2. Port History and Upstreaming Timeline

No riscv64 port history exists in upstream Django. As of 2026-12-04, GitHub searches against django/django all return zero results: issue and PR search for "riscv", "riscv64" and "risc-v" (each with is:issue and is:pr), commit search "riscv" and "riscv64", and code search "riscv", "riscv64", "risc-v", "RISCV", "rvv" and "vfloat32m1_t". In a clone, `git log -i --grep=riscv` over the most recent 3000 commits returned 0 commits, and `git grep -i riscv` on HEAD found 0 matches. The only "RISC" string in the tree is docs/ref/contrib/gis/geos.txt:1101 (byte order note, unrelated).

| Date | Event | Source |
|---|---|---|
| n/a | No riscv64-specific commit, issue or PR in django/django | GitHub search, local clone |
| 2025 (ALT-PU-2025-5764) | ALT Linux errata for python3-module-django 5.1.8 on riscv64 (CVE-2025-27556) | [ALT errata](https://errata.altlinux.org/ALT-PU-2025-5764) |
| 2026-04-12 | Ubuntu resolute Release pocket publishes python3-django 3:5.2.9-0ubuntu4 on riscv64 | Launchpad API, see Section 8 |
| 2026-10-01 | Ubuntu resolute Updates and Security publish 3:5.2.9-0ubuntu4.3 on riscv64 | Launchpad API, see Section 8 |

Full-history absence is not fully confirmed: the clone history was depth 3000, and the Django Trac tracker (code.djangoproject.com) was not searched (its robots.txt disallows automated access) [NEEDS VERIFICATION]. Django has no architecture-specific code to port, so no upstreaming effort is applicable.

## 3. Upstream Support Tier

No formal platform tier policy and no CPU-architecture support list exists. Support is defined by supported Python versions and databases (docs/faq/install.txt: MariaDB, MySQL, SQLite, Oracle, PostgreSQL). docs/platforms/ does not exist. Platform support is inherited from CPython and the dependency stack.

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Formal tier | None defined | None defined | None defined |
| Upstream CI | GitHub-hosted x86_64 (ubuntu-latest, ubuntu-24.04, windows-latest) | None found | None |
| Official binaries | py3-none-any wheel and sdist on PyPI | same | same |
| Release-blocking | Not applicable | Not applicable | Not applicable |

## 4. Technical Architecture and RISC-V-Specific Subsystems

Django has no architecture-specific components. Verified in the clone at 2bf4618: zero .c, .h, .S, .asm, .rs, .pyx files; no .S or .s assembly files; no arch/ directory; no JIT backend; no SIMD dispatch. A grep of django/ for platform.machine, platform.processor, aarch64, x86_64 and amd64 printed no matching files; other arch-dependent patterns were not searched. Counts: riscv64-specific files 0, amd64-specific files 0, arm64-specific files 0, "#ifdef __riscv" guards 0.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| JIT | Not applicable | Not applicable | Not applicable |
| SIMD | Not applicable | Not applicable | Not applicable |
| Crypto | Delegated to optional hashers (argon2-cffi, bcrypt) | same | same |
| Assembly | None | None | None |

Native code relevant to Django lives in the interpreter and in optional dependencies (see Section 9).

## 5. Build System, Cross-Compilation, and Toolchain

No native build system: no CMakeLists.txt, configure, Dockerfile, docker-compose, *.cmake, go.mod, Cargo.toml or package.json at the root; no BUILDING.md, docs/building.md or docs/cross-compilation.md. The INSTALL file reads: "make sure you have Python 3.12 or greater installed. Then run: python -m pip install ." ([docs/intro/install](https://docs.djangoproject.com/en/stable/intro/install/) is referenced).

Build metadata from pyproject.toml: `[build-system] requires = ["setuptools>=83"]`, build-backend `setuptools.build_meta`, requires-python `>= 3.12`.

Commands for riscv64:
- From PyPI: `python -m pip install Django`
- From source: `python -m pip install .`
- Build a wheel on any host (no cross-compilation needed): `python -m pip wheel .` or `python -m build`

Toolchain: no GCC or Clang is needed for Django itself. QEMU: none used by upstream CI (grep for qemu, aarch64, arm64, platform:, buildx, s390, ppc64 across .github and tox.ini returned zero matches). Known -DUSE_X=OFF flags: none. Known build failures: none found. Compiled optional dependencies need riscv64 wheels or a C toolchain (Section 9).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Core framework (pure Python) | Yes | Yes | Yes, via Python interpreter [NEEDS VERIFICATION: no upstream riscv64 test run found] |
| Password hashing (argon2, bcrypt) | Wheels | Wheels | argon2-cffi-bindings has riscv64 wheels; bcrypt has none on PyPI |
| ImageField (Pillow) | Wheels | Wheels | No PyPI wheel; distro package or source build |
| Database drivers | Wheels | Wheels | psycopg-binary has riscv64 wheels; mysqlclient and oracledb have none |

Functional gaps in Django itself: none identified. Performance gaps: no benchmark data found; riscv64 benchmarks were not searched exhaustively, so this is not evidence of absence [NEEDS VERIFICATION]. The [RISE blog](https://riseproject.dev/blog/) index lists 41 posts and none mentions Django. Security hardening gaps and NaN or floating-point semantic issues: Data not available; no riscv-related issues exist to inspect and no search specific to these topics was run.

## 7. CI/CD Infrastructure

No riscv64 CI exists. Read in the clone at commit 2bf4618: all 18 workflow files (benchmark, check-migrations, check_commit_messages, check_pr_limit, check_pr_quality, coverage_comment, coverage_tests, docs, docs_win, labels, linters, playwright, postgis, python_matrix, schedule_tests, schedules, screenshots, tests), .github/workflows/data/ and tox.ini. A case-insensitive grep for "riscv" returned zero matches. `runs-on` values: ubuntu-latest (29), ubuntu-24.04 (2), windows-latest (4), all GitHub-hosted x86_64. No self-hosted runner, no QEMU. No .gitlab-ci.yml, Jenkinsfile or .cirrus.yml. Triggers: pull_request, push, pull_request_target, schedule, workflow_dispatch, and workflow_run in coverage_comment.yml.

RISE: no use of RISE riscv64 runners by Django found. The [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/) lists 75 packages and Django is not among them.

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI runner | GitHub-hosted x86_64 | None | None |
| Emulation | n/a | None | None |
| RISE runners | n/a | n/a | Not used |

## 8. Distribution and Release Status

- PyPI ([JSON](https://pypi.org/pypi/django/json)): latest 6.1.4, 451 releases. The 6.1.4 files are django-6.1.4-py3-none-any.whl and django-6.1.4.tar.gz. No filename in any release contains "riscv". The pure-Python wheel installs on riscv64.
- RISE package index ([GitLab PyPI index](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/django/)): 821 links, sdists and py3-none-any wheels (newest 6.1.2, 6.1.3, 6.1.4); no riscv entries and none needed.
- Ubuntu 26.04 (resolute): [Launchpad API query](https://api.launchpad.net/devel/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=python3-django&exact_match=true&distro_arch_series=https://api.launchpad.net/devel/ubuntu/resolute/riscv64&status=Published) returned 3 Published entries on resolute/riscv64: 3:5.2.9-0ubuntu4 (Release, 2026-04-12), 3:5.2.9-0ubuntu4.3 (Security, 2026-10-01) and 3:5.2.9-0ubuntu4.3 (Updates, 2026-10-01); architecture_specific=False (arch:all). Discrepancy: the [packages.ubuntu.com page](https://packages.ubuntu.com/resolute/python3-django) contains no "riscv64" text because the package is architecture "all"; the page alone does not confirm riscv64 availability, while Launchpad does.
- Arch Linux RISC-V: [repo listing](https://archriscv.felixc.at/repo/extra/) shows python-django-5.2.14-1-any.pkg.tar.zst.
- ALT Linux: python3-module-django 5.1.8 on riscv64 ([errata](https://errata.altlinux.org/ALT-PU-2025-5764)).
- Alpine: py3-django-pyc 4.2.16-r0 on riscv64 ([edge/community](https://pkgs.alpinelinux.org/package/edge/community/riscv64/py3-django-pyc)).
- GitHub releases: Not verified: release assets for this repository. Django does not normally attach binaries to releases [NEEDS VERIFICATION].

Distro versions lag upstream 6.1.4: Ubuntu 5.2.9, Arch 5.2.14, ALT 5.1.8, Alpine 4.2.16.

What a user must do: `pip install Django` on a riscv64 Python >= 3.12, or install the distro package.

## 9. Dependencies

Ubuntu versions below are from packages.ubuntu.com (resolute, riscv64).

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| Python (runtime-dependency, critical) | Interpreter, requires >= 3.12 | Interpreter port; not separately researched here | Not verified | RISE post says [Python now officially supports RISC-V](https://riseproject.dev/2026/08/24/python-now-officially-supports-risc-v/) (title only, not read in full) [NEEDS VERIFICATION] | RISE Python work |
| setuptools (build-dependency, critical) | Build backend, >= 83 | Not separately checked | Not verified | Not separately checked | Not available |
| asgiref (runtime-dependency, critical) | ASGI glue, pure Python | Ubuntu python3-asgiref 3.11.0-1 | Pure Python | 3.13.0 on PyPI is py3-none-any | Ubuntu version is older than Django's >=3.13 |
| sqlparse (runtime-dependency, critical) | SQL parser, pure Python | Ubuntu python3-sqlparse 0.5.4-1ubuntu0.1 | Pure Python | 0.6.1 on PyPI is py3-none-any | None |
| argon2-cffi (runtime-dependency, optional) | Password hashing (C via argon2-cffi-bindings) | Ubuntu python3-argon2 25.1.0-2 | Not verified | argon2-cffi-bindings 26.2.0 has riscv64 wheels (manylinux_2_34, musllinux_1_2) | No blocking issues found |
| bcrypt (runtime-dependency, optional) | Password hashing (Rust extension) | Ubuntu python3-bcrypt 5.0.0-3build1 | Not verified | PyPI 5.1.0 has no riscv64 wheel among 44 files | Issue search "riscv64 repo:pyca/bcrypt" returned 0 |
| psycopg (runtime-dependency, optional) | PostgreSQL driver (and psycopg-pool) | Ubuntu python3-psycopg 3.3.2-1build1 | psycopg issue #883 "Tests failing on riscv64" closed; #1497 open, general race condition | psycopg-binary 3.3.9 has riscv64 wheels (manylinux_2_38/2_39, musllinux_1_2) | None open |
| mysqlclient (runtime-dependency, optional) | MySQL driver (C extension) | Ubuntu python3-mysqldb 1.4.6-2build8 | Not verified | PyPI 2.3.2 is sdist only | Ubuntu version is older than >=2.2.1 |
| python-oracledb (runtime-dependency, optional) | Oracle driver | Ubuntu python3-oracledb 1.2.1-3build7 | Not verified | PyPI 26.2.0 has no riscv64 wheel | Not investigated; thin mode is pure Python [NEEDS VERIFICATION]. Ubuntu older than >=4.0.2 |
| Pillow (runtime-dependency, optional) | ImageField support (C, SIMD) | Ubuntu python3-pil 12.1.1-2ubuntu1.x | Pillow issue #9603 (avif write test fails on riscv64) closed | PyPI 13.0.0 has no riscv64 wheel; [issue #9462](https://github.com/python-pillow/Pillow/issues/9462) closed | No open blocker |
| NumPy (test-dependency, optional) | Test numerics (SIMD) | Ubuntu python3-numpy 1:2.3.5+ds-3ubuntu1 | Not verified | PyPI 2.5.5 has no riscv64 wheel | [numpy/numpy#30216](https://github.com/numpy/numpy/issues/30216) open |
| PyYAML (test-dependency, optional) | Test YAML parsing (optional libyaml C ext) | Ubuntu python3-yaml 6.0.3-1build1 | Not verified | PyPI 6.0.4 has no riscv64 wheel | [yaml/pyyaml#924](https://github.com/yaml/pyyaml/issues/924) open |
| pylibmc (test-dependency, optional) | Memcached client (C, libmemcached) | Ubuntu python3-pylibmc 1.6.3-2build3 | Not verified | PyPI 1.8.0 has no riscv64 wheel | Not investigated. Ubuntu older than >=1.7 |

Other test dependencies, all found in Ubuntu resolute riscv64 and pure Python unless noted: pymemcache 4.0.0-9, redis 6.4.0-1, tblib 3.2.2-1, geoip2 2.9.0+dfsg1-5build1 (older than Django's >=4.8), jinja2 3.1.6-1build1, docutils 0.22.4+dfsg-1, aiosmtpd 1.4.6-6, pywatchman 4.9.0-9build3 (small C extension). black, playwright and colorama were not checked.

Overall: every checked dependency has a riscv64 Ubuntu package. Missing PyPI riscv64 wheels (bcrypt, NumPy, Pillow, PyYAML, mysqlclient, python-oracledb, pylibmc) mean source builds for pip users. Older Ubuntu versions only affect running the Django test suite from distro packages.

## 10. Ecosystem Status

Django has a large third-party package ecosystem (Django apps, for example django-health-check, which Ubuntu rebuilt for riscv64 in a [noble test rebuild](https://launchpad.net/ubuntu/+archive/test-rebuild-20231206-noble-riscv64-tests/+build/27168525)). Data not available: ecosystem size, riscv64 coverage fraction and the number of Django packages with native extensions were not searched. The RISE wheel builder lists 75 packages and Django is not among them. RISE python-wheels uses Django 4.2.17 only as a test dependency in build-grimp.yml ([riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels)). Pure-Python ecosystem packages need no riscv64 wheels; those that depend on compiled packages inherit the gaps in Section 9.

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| none | No riscv issues in django/django on GitHub | n/a | n/a | All searches returned 0 |
| [numpy/numpy#30216](https://github.com/numpy/numpy/issues/30216) | Build and distribute manylinux wheels for riscv64 | Open | Low for Django | Test dependency |
| [yaml/pyyaml#924](https://github.com/yaml/pyyaml/issues/924) | Add riscv64 wheel to PyPI releases | Open | Low for Django | Test dependency |
| python-pillow/Pillow #9603, #9462 | avif test failure on riscv64; riscv64 wheel request | Closed | Low | No riscv64 wheel seen on PyPI despite closure |
| psycopg #883 | Tests failing on riscv64 | Closed | Low | #1497 open, not riscv64-specific |

Correctness bugs: none found. Django Trac was not searched (robots.txt disallowed), so Trac tickets are unexamined.

## 12. Objections and Upstream Blockers

No stated objections found. No technical blockers: the code is architecture-independent. No organizational blockers found; no riscv-related discussion exists in the places searched. Acceptance probability: not applicable, as no upstream patch is required. Trac and the Django forum were not searched.

## 13. Readiness Assessment

- **Color:** green
- **Release provider:** upstream

Justification: Step 0 applies: Django is architecture-independent and inherits riscv64 from its runtime. Django 6.1.4 on PyPI ships only a pure-Python py3-none-any wheel and sdist ([PyPI JSON](https://pypi.org/pypi/django/json)); the clone at commit 2bf4618 has no .c, .S or .rs files and zero "riscv" matches. Missing riscv64 CI is not penalized (none exists; all runners are GitHub-hosted x86_64). Distro packages confirm availability: [Ubuntu 26.04 python3-django 3:5.2.9-0ubuntu4.3 on riscv64](https://api.launchpad.net/devel/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=python3-django&exact_match=true&distro_arch_series=https://api.launchpad.net/devel/ubuntu/resolute/riscv64&status=Published), Arch RISC-V 5.2.14-1 (any), ALT Linux, Alpine. Findings dated 2026-12-04, verified live, confidence high.

Pending work that could change the grade: none affecting the grade. No RISE involvement specific to Django (only incidental: Django 4.2.17 as a test dependency in riseproject-dev/python-wheels build-grimp.yml). Zero riscv issues, PRs, commits or code in django/django on GitHub; Trac was not searched. Caveats outside Django: optional compiled dependencies (bcrypt, NumPy, Pillow, PyYAML, mysqlclient, oracledb, pylibmc) have no riscv64 PyPI wheels, so pip users build from source; tracked in numpy/numpy#30216 and yaml/pyyaml#924 (both open). Ubuntu ships Django 5.2.9 versus upstream 6.1.4.
## 14. Investment Analysis

RISE check: no RISE blog post, repository, funded work or runner usage specific to Django was found (checked the RISE blog, wheel builder, riseproject-dev GitHub repositories and code search). Only incidental use of Django 4.2.17 as a test dependency exists. No sizing below duplicates RISE work.

### 14.1 Functional Enablement

None required for Django itself. Effort estimates below are judgment, not from sources.

### 14.2 Performance Optimization

No Django-specific work. Benchmark data: Data not available: no riscv64 Django benchmarks found [NEEDS VERIFICATION]. Performance depends on the Python interpreter.

### 14.3 CI/CD Infrastructure

Optional: add a riscv64 job to Django's test matrix (upstream has none). Low value given pure Python; would mainly exercise compiled dependencies.

### 14.4 Ecosystem Enablement

Highest-value work is in dependencies: riscv64 wheels for NumPy ([#30216](https://github.com/numpy/numpy/issues/30216)), PyYAML ([#924](https://github.com/yaml/pyyaml/issues/924)), Pillow, bcrypt, mysqlclient, python-oracledb and pylibmc, possibly via the RISE wheel builder.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | None for Django core | 0 | n/a | Low |
| CI/CD | Optional riscv64 CI job for Django | 1-2 | Django / RISE | Low |
| Ecosystem | riscv64 wheels for bcrypt, Pillow, mysqlclient, oracledb, pylibmc via RISE wheel builder | 2-4 | RISE | Medium |
| Ecosystem | Track NumPy and PyYAML wheel issues | 1 | RISE | Medium |

## 15. References

- [Django repository](https://github.com/django/django)
- [Django homepage](https://www.djangoproject.com/)
- [DSF foundation page](https://www.djangoproject.com/foundation/)
- [PyPI JSON for django](https://pypi.org/pypi/django/json)
- [RISE GitLab PyPI index for django](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/django/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog](https://riseproject.dev/blog/)
- [RISE: Python now officially supports RISC-V](https://riseproject.dev/2026/08/24/python-now-officially-supports-risc-v/)
- [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels)
- [Launchpad: python3-django on resolute riscv64](https://api.launchpad.net/devel/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=python3-django&exact_match=true&distro_arch_series=https://api.launchpad.net/devel/ubuntu/resolute/riscv64&status=Published)
- [packages.ubuntu.com python3-django (resolute)](https://packages.ubuntu.com/resolute/python3-django)
- [Arch Linux RISC-V extra repository](https://archriscv.felixc.at/repo/extra/)
- [ALT Linux errata ALT-PU-2025-5764](https://errata.altlinux.org/ALT-PU-2025-5764)
- [Alpine py3-django-pyc riscv64](https://pkgs.alpinelinux.org/package/edge/community/riscv64/py3-django-pyc)
- [Ubuntu noble riscv64 test rebuild of python-django-health-check](https://launchpad.net/ubuntu/+archive/test-rebuild-20231206-noble-riscv64-tests/+build/27168525)
- [Python discourse: Packaging support for riscv64](https://discuss.python.org/t/packaging-support-for-riscv64/58475)
- [numpy/numpy#30216](https://github.com/numpy/numpy/issues/30216)
- [yaml/pyyaml#924](https://github.com/yaml/pyyaml/issues/924)
- [python-pillow/Pillow#9462](https://github.com/python-pillow/Pillow/issues/9462)
