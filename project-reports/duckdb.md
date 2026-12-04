---
title: DuckDB
parent: Project Reports
color: yellow
dependencies:
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: Ninja
    relation: build-dependency
    criticality: optional
  - name: GNU make
    relation: build-dependency
    criticality: critical
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: jemalloc
    relation: runtime-dependency
    criticality: optional
  - name: brotli
    relation: runtime-dependency
    criticality: optional
  - name: QEMU
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="duckdb" %}

# DuckDB

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** yellow<br/>
**Scope:** RISC-V (riscv64/linux) support status for DuckDB<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

DuckDB is an in-process analytical SQL database engine written in C++ (C++17 minimum), MIT licensed ([duckdb/duckdb](https://github.com/duckdb/duckdb), [duckdb.org](https://duckdb.org/)). The core is vectorized and portable C++. Most third-party code is vendored under third_party/ (brotli, fmt, fsst, jemalloc, lz4, mbedtls, miniz, re2, snappy, thrift, utf8proc, yyjson, zstd and others) and compiled in, so the build does not link distro libraries.

Governance: DuckDB and related projects are governed by the independent DuckDB Foundation (Stichting DuckDB Foundation, Netherlands non-profit, [duckdb.foundation](https://duckdb.foundation)). The Foundation holds the core IP and trademarks. Its board has three members: Hannes Muehleisen (Chair), Mark Raasveldt and Peter Boncz. It is not a Linux Foundation, CNCF or Apache project. Listed sponsors: Gold (at least EUR 100k per year) AWS, MotherDuck, Posit; technical donors Cloudflare and Namespace; open-source grants Bloomberg; 17 Silver sponsors. [NEEDS VERIFICATION] (single source: the Foundation site). The repository has no MAINTAINERS, CODEOWNERS, PLATFORMS.md or SUPPORT.md; governance documents are CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md and AI_POLICY.md. Company affiliations of individual maintainers: Data not available (not stated in the repository or the Foundation site).

Culture on new ports: maintainers merged a community riscv64 CI job (#16549) and a platform-detection fix (#27669). However, on 2026-03-24 the maintainer szarnyasg closed the request for official riscv64 release builds (#21494), stating it was "a bit too early to introduce RISC-V build in our main build pipeline" and that RISC-V would be supported as an unofficial platform for self-builds (paraphrased, not verbatim) [NEEDS VERIFICATION]. Not verified: full issue bodies and comments.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2025-02-28 | First riscv commit e3b004aa16b by "Mocus": Docker support for RISC-V CI | [PR #16549](https://github.com/duckdb/duckdb/pull/16549) |
| 2025-03-09 | Follow-up bb85a30add3: run package update before install | [PR #16549](https://github.com/duckdb/duckdb/pull/16549) |
| 2025-03-13 | PR #16549 merged as c9dd40f144e by Mark (another source gives 2025-03-06; discrepancy not reconciled) | [PR #16549](https://github.com/duckdb/duckdb/pull/16549) |
| 2025-05-21 | v1.3.0, first release containing the CI-only riscv change | git tag dates |
| 2026-03-19 | Issue #21494 opened by gounthar: request for riscv64 release binaries and Python wheels. Reports native build on BananaPi F3 (SpacemiT K1), GCC 14.2.0, about 2 hours with make -j8, 4,064 tests passed with 0 failures in 29 minutes [NEEDS VERIFICATION] | [#21494](https://github.com/duckdb/duckdb/issues/21494) |
| 2026-03-19 | PR #21496 opened by Bruno Verachten: add riscv64 to Linux CLI release builds (RISE runner ubuntu-24.04-riscv, manylinux_2_39_riscv64). Closed; no merge evidence | [#21496](https://github.com/duckdb/duckdb/pull/21496) |
| 2026-03-24 | Issue #21494 closed as completed by szarnyasg | [#21494](https://github.com/duckdb/duckdb/issues/21494) |
| 2026-04-03 | PR #21802 "Fix platform detection" (Dominique Belhachemi) opened; closed, no merge evidence, apparently superseded | [#21802](https://github.com/duckdb/duckdb/pull/21802) |
| 2026-06-23 | RISE python-wheels issue #3 "duckdb riscv64 support" opened | [python-wheels#3](https://github.com/riseproject-dev/python-wheels/issues/3) |
| 2026-08-25 | RISE PR #395 adds build-duckdb.yml for riscv64 wheels (closed; merge not confirmed) | [python-wheels#395](https://github.com/riseproject-dev/python-wheels/pull/395) |
| 2026-10-20 | DuckDB v2.0.0 released; does not contain the platform fix | git tag dates |
| 2026-10-22 | PR #27669 merged (802b3d4c4f4, Carlo Piovesan, author Steven Lee): platform detection for LoongArch64 and RISC-V 64 | [#27669](https://github.com/duckdb/duckdb/pull/27669) |
| 2026-11-19 | v2.0.1 released with the fix via cherry-pick 1bbe9cf9b7 | git tag dates |

Key contributors: Mocus (riscv64 CI), Bruno Verachten / gounthar (release-build request and PR), Steven Lee (platform fix), Carlo Piovesan and Mark Raasveldt (merges). Organizations: Data not available.

Fully upstream: partially. Platform detection and a non-blocking CI job are on main. Release pipeline support is not upstream. The RISE python-wheels builds are in a separate repository.

## 3. Upstream Support Tier

No written tier policy exists: no PLATFORMS.md or SUPPORT.md, CONTRIBUTING.md does not cover platforms, and no docs page supported_platforms exists (404). Per DuckDB docs, riscv64 sits under "unofficial and unsupported platforms" ([docs page](https://duckdb.org/docs/current/dev/building/unofficial_and_unsupported_platforms)) [NEEDS VERIFICATION] (only an excerpt of the page was seen).

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Official release binary | Yes (PyPI wheels manylinux_2_28) | Yes (PyPI wheels manylinux_2_28) | No (PyPI 2.0.1 has no riscv wheel) |
| Release CI | Yes | Yes | None |
| Blocking CI | Yes | Yes | No, allow-failure |
| Test suite in CI | Yes | Yes | No, only `PRAGMA platform;` |
| Platform string | linux_amd64 | linux_arm64 | linux_riscv64 (since v2.0.1) |

amd64 and arm64 rows are inferred from the PyPI 2.0.1 file list and the existence of release workflows; their CI detail was not individually read.

## 4. Technical Architecture and RISC-V-Specific Subsystems

DuckDB has no RISC-V-specific optimized code. The terms riscv, riscv64, vfloat32m1_t and rvv appear in only two files outside third_party: src/include/duckdb/common/platform.hpp and .github/workflows/DockerTests.yml (the three "rvv" hits were false positives in data strings). There are no assembly files, no JIT backend, no RVV intrinsics and no riscv_vector.h use.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Core engine (vectorized execution, hashing, sorting) | Scalar C++, compiler autovectorization | Scalar C++, compiler autovectorization | Scalar C++ |
| Platform string detection (platform.hpp) | Yes | Yes | Yes, 2 lines (67-68), added by #27669 |
| Task scheduler thread-id fast path | Generic | Inline asm only on Apple aarch64 | Generic |
| Compiler flags (architecture_flags.cmake) | -march flags | -march flags | None, baseline codegen |
| jemalloc | Supported | Supported | LG_QUANTUM 4 for __riscv in vendored quantum.h |
| brotli | Supported | Supported | BROTLI_TARGET_RISCV64 defined (brotli_platform.h:208-209) |
| zstd, snappy, lz4, re2, mbedtls SIMD paths | Present | Present | Scalar fallback, no RVV |

The riscv64 port is functional but unoptimized. It is not a stub, because the engine has almost no hand-written architecture-specific code for any target. ISA extensions used: none beyond the compiler default. The riscv64 Docker CI in PR #16549 used `-march=rv64gcv_zicsr_zifencei_zihintpause_zvl256b`, but the current DockerTests.yml sets no -march flag.

## 5. Build System, Cross-Compilation, and Toolchain

Build: `GEN=ninja make` (the Makefile wraps cmake with the Ninja generator and builds into build/release). Requirements: CMake (cmake_minimum_required 3.14...3.29) and a C++17 compiler; duckdb.org recommends Ninja ([build overview](https://duckdb.org/docs/2.0/dev/building/overview.html)). A commented-out CI entry notes "Need CMake >= 3.19, GCC >= 11". platform.hpp raises an #error for GCC < 5 or `_GLIBCXX_USE_CXX11_ABI == 0` unless DUCKDB_PLATFORM or DUCKDB_EXPLICIT_PLATFORM is set. Debug builds need at least 25 GB disk.

Upstream CI cross-build recipe (from [DockerTests.yml](https://github.com/duckdb/duckdb/blob/main/.github/workflows/DockerTests.yml), commit 9e46e0a0):

```
sudo apt-get install -y g++ git make cmake ninja-build g++-13-riscv64-linux-gnu
CC=riscv64-linux-gnu-gcc-13
CXX=riscv64-linux-gnu-g++-13
LD_LIBRARY_PATH=/usr/riscv64-linux-gnu/lib:/usr/riscv64-linux-gnu/lib64
DUCKDB_PLATFORM=linux_riscv64
sudo ln -s /usr/riscv64-linux-gnu/lib/ld-linux-riscv64-lp64d.so.1 /lib/ld-linux-riscv64-lp64d.so.1
GEN=ninja make && ./build/release/duckdb -c 'PRAGMA platform;'
```

QEMU: docker/setup-qemu-action@v3 registers binfmt handlers, so the cross-built binary runs transparently. No explicit `qemu-riscv64 -L` command and no CMake toolchain file exist in the repo.

Native build: reported in #21494 on BananaPi F3, GCC 14.2.0, Debian Trixie, about 2 hours, make -j8 [NEEDS VERIFICATION]. A native `apt-get install g++ git make cmake ninja-build` then `GEN=ninja make` is inferred, not verified.

Options: ENABLE_JEMALLOC (default on for 64-bit Linux; `-DENABLE_JEMALLOC=OFF` is an untested fallback), DUCKDB_OPTIMIZATION_PROFILE (only amd64 and arm64 get -march flags), BUILD_UNITTESTS, DISABLE_THREADS, NATIVE_ARCH. No riscv64-specific OFF flags are documented. Known build failures on riscv64: none found. In PR #21496, ccache was not available in Rocky Linux 10 repos on riscv64, so the build used plain gcc/g++.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Core engine builds | Yes | Yes | Yes (CI cross-build; native build reported in #21494) |
| Test suite passes | Yes | Yes | Reported 4,064 passed, 0 failed on K1 hardware [NEEDS VERIFICATION]; not run in upstream CI |
| Correct platform string | Yes | Yes | Yes since v2.0.1 (reported linux_amd64 before) |
| Extension auto-install | Yes | Yes | Requests linux_riscv64; whether extensions.duckdb.org serves it is unverified |
| Official CLI binary | Yes | Yes | No |
| Python wheel on PyPI | Yes | Yes | No (RISE index only) |

Functional gaps: no official binaries or wheels; extension availability unverified. Before #27669, `INSTALL` on riscv64 fetched an x86-64 extension binary and `LOAD` failed ([#27669](https://github.com/duckdb/duckdb/pull/27669)). DuckDB docs reportedly state the platform was misreported as amd64 on RISC-V since 1.5.2 [NEEDS VERIFICATION].

Performance gaps: no riscv64 vs arm64 or amd64 benchmark data is available (Not verified: no benchmark source located). The only figures are build time (about 2 hours) and test time (29 minutes) on one SpacemiT K1 board. Gaps from missing SIMD exist only in vendored libraries (zstd, snappy, lz4, mbedtls); the engine itself relies on autovectorization on all targets.

Security hardening gaps: Data not available (hardening flags not examined). NaN and floating-point semantics: Data not available. No duckdb issues match "riscv nan floating".

## 7. CI/CD Infrastructure

riscv64 CI exists in [DockerTests.yml](https://github.com/duckdb/duckdb/blob/main/.github/workflows/DockerTests.yml), job `linux-tests` ("Cross tests on Linux"), matrix entry `host: ubuntu-24.04, architecture: riscv64, allow-failure: true` with `continue-on-error`. Facts read from the file at commit 9e46e0a0 (2026-12-04):

- Runs on an x86 GitHub-hosted ubuntu-24.04 runner, not native riscv64 hardware. Cross-compiles with g++-13 and runs under QEMU user-mode.
- The only run command is `./build/release/duckdb -c 'PRAGMA platform;'`. No test suite runs. The `skip_tests` input is unused in this job.
- The step ends in `|| echo 'DOCKER TEST RESULT: FAILURE'`, so it exits 0 whether the build succeeds or not. The job cannot go red from a build failure.
- Triggers: workflow_call, workflow_dispatch, repository_dispatch, and push or pull_request only when the path .github/workflows/DockerTests.yml changes. No schedule. No other workflow in the repo calls it. It does not run on ordinary code PRs or pushes. Not verified: external callers.
- Sibling matrix: loongarch64 enabled with allow-failure; x86_64, aarch64, ppc64le, s390x commented out. The `linux-docker-tests` job covers only linux/amd64 and linux/arm64.
- No riscv64 in Main.yml, NightlyTests.yml, OnTag.yml or StagedUpload.yml. No .gitlab-ci.yml, Jenkinsfile or .cirrus.yml.
- RISE runners: upstream does not use them. PR #21496 proposed the ubuntu-24.04-riscv runner label; it shows no merge evidence. RISE python-wheels builds duckdb on that label.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Runner | Hosted x86 | Hosted arm | x86 host with QEMU, cross-compiled |
| Tests run | Yes | Yes | No |
| Blocking | Yes | Yes | No |
| Release build | Yes | Yes | None |

amd64 and arm64 details are inferred [NEEDS VERIFICATION]. Native hardware evidence exists only in issue #21494 (BananaPi F3 and RISE Scaleway EM-RV1 runners, where the full test suite was reportedly cancelled after 6 hours) [NEEDS VERIFICATION].

## 8. Distribution and Release Status

| Channel | riscv64 status | Source |
|---|---|---|
| Upstream PyPI duckdb 2.0.1 | No riscv wheel. Scanned all 172 releases, no filename contains "riscv" | [PyPI JSON](https://pypi.org/pypi/duckdb/json) |
| Upstream GitHub releases | Not verified: release assets not checked | not verified |
| RISE wheel index | duckdb 1.5.5, 1.5.6 and a 2.0.0 entry (manylinux_2_39_riscv64, cp312-cp314); duckdb-cli 1.5.6. GitLab index lists only 1.5.5 wheels for cp312, cp313, cp314 | [python-wheels](https://github.com/riseproject-dev/python-wheels), [RISE GitLab index](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/duckdb/) |
| Ubuntu 26.04 (resolute) | No duckdb, python3-duckdb or libduckdb package (name search, resolute suite only) | [packages.ubuntu.com](https://packages.ubuntu.com/search?keywords=DuckDB&suite=resolute&searchon=names&section=all) |
| Arch Linux RISC-V | duckdb 2.0.1-1 and python-duckdb 2.0.1-1 in [extra] | [archriscv extra](https://archriscv.felixc.at/repo/extra/) |
| Debian, Fedora | Data not available: not searched | |
| npm, Maven, OCI | Data not available: not searched. The DuckDB Docker image supports only amd64 and arm64 per #21494 [NEEDS VERIFICATION] | |

Discrepancy: the python-wheels YAML lists a 1.5.6 and a 2.0.0 entry, while the GitLab index shows only 1.5.5. The RISE index lags upstream (2.0.1).

User path to a working binary: (1) install the Arch Linux RISC-V package, (2) install a RISE-built wheel from the RISE index (versions as above), or (3) build from source with `GEN=ninja make` (about 2 hours on K1-class hardware). Extensions on riscv64 are unverified.

## 9. Dependencies

Dependencies are mostly vendored in third_party/ and compile into DuckDB. Dependency graph data: Data not available. Ubuntu checks are name-only and do not verify riscv64 builds.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| CMake | build-dependency (critical) | Cross-build CI installs it from Ubuntu on x86 | Not separately tested | Data not available | Data not available |
| Ninja | build-dependency (optional) | Used as generator (GEN=ninja) in CI | Not separately tested | Data not available | Data not available |
| GNU make | build-dependency (critical) | Used by the top-level Makefile wrapper | Not separately tested | Data not available | Data not available |
| GCC | build-dependency (critical) | CI uses g++-13 riscv64 cross toolchain; #21494 reports native GCC 14.2.0 | Covered by DuckDB CI only | Data not available | Data not available |
| jemalloc | runtime-dependency (optional) | Vendored; quantum.h has __riscv branch (LG_QUANTUM 4) | Covered by DuckDB QEMU CI only | n/a (vendored) | jemalloc issues #2323 (riscv64gc, closed 2022-08-29), #1401 (closed 2019-01-03); open #2399 cross build for RISCV64 (2023-03-21) |
| brotli | runtime-dependency (optional) | Vendored; brotli_platform.h defines BROTLI_TARGET_RISCV64 | Covered by DuckDB CI only | n/a (vendored); libbrotli-dev name exists in resolute, riscv64 unverified | google/brotli#1637 open: RISE runner request (2026-11-27), CI request not a blocker |
| QEMU | test-dependency (optional) | Not applicable (emulator) | Used via docker/setup-qemu-action@v3 for the riscv64 smoke run | Data not available | Data not available |

Additional vendored dependencies (all "covered by DuckDB CI only", no confirmed riscv64 blocker): mbedtls (alignment.h matches only the IAR macro __ICCRISCV__, not riscv support; open issue #9003 is not riscv-specific), lz4 (lz4#1633 RVV optimization proposal closed 2025-07-15), zstd (zstd riscv64 issues: Data not available), snappy, re2, fmt, yyjson, thrift, miniz, fsst, utf8proc (no riscv64 issues found where checked). libdivide: not confirmed vendored. No BLAS/LAPACK, JIT or external SIMD library is declared in CMakeLists.txt or third_party/. Recursion to second-level dependencies of CMake, Ninja and GCC: Data not available.

## 10. Ecosystem Status

DuckDB has a Python package ecosystem (duckdb, duckdb-cli) and a downstream data-stack of packages. In the RISE python-wheels repo, other workflows matched "duckdb": sqlglotc, pytrilogy, oxbow, pyfixest, deltalite, vegafusion, polyglot-sql-chio, vortex-data, adbc-driver-manager (string matches only; the nature of the dependency was not read) [NEEDS VERIFICATION]. RISE wheel builder coverage: duckdb and duckdb-cli built on RISE runner label ubuntu-24.04-riscv from [build-duckdb.yml](https://github.com/riseproject-dev/python-wheels/blob/main/.github/workflows/build-duckdb.yml). Extension ecosystem (core and community extensions at extensions.duckdb.org): Data not available. Whether linux_riscv64 builds are served was not checked. Ecosystem size and riscv64 coverage fraction: Data not available.

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#27669](https://github.com/duckdb/duckdb/pull/27669) | Fix platform detection for LoongArch64 and RISC-V 64 | Merged 2026-10-22, in v2.0.1 | Medium | Extension INSTALL fetched x86-64 binary, LOAD failed. Fixed |
| [#21494](https://github.com/duckdb/duckdb/issues/21494) | Add riscv64 to release binaries and Python wheel builds | Closed 2026-03-24 | Medium | Feature request, not a bug; maintainer deferred |
| [#21496](https://github.com/duckdb/duckdb/pull/21496) | ci: add riscv64 to Linux CLI release builds | Closed, merge unverified | Low | No riscv64 release job on main |
| [#21802](https://github.com/duckdb/duckdb/pull/21802) | Fix platform detection | Closed, merge unverified | Low | Apparent earlier attempt, superseded |
| [python-wheels#3](https://github.com/riseproject-dev/python-wheels/issues/3) | duckdb riscv64 support | Open | Low | Status "Available in RISE PyPI"; marked blocked by #41 (polars-runtime) on 2026-06-23 |

No open riscv64 correctness or performance bugs were found in duckdb/duckdb searches (no issues match "riscv64 performance", "riscv64 bug" or "riscv nan floating"). Other terms ("rv64", "risc-v") were not checked. Correctness bugs: none found. Not RISC-V relevant: #27881 (OpenHarmony arm64), #1098 (Pi Zero), #19962 (LoongArch64).

## 12. Objections and Upstream Blockers

Stated objection: on 2026-03-24 szarnyasg wrote that a riscv64 build in the main pipeline was too early and that RISC-V would be an unofficial platform [NEEDS VERIFICATION] (paraphrase; the issue text itself was not verified).

Technical blockers: the full native build takes about 2 hours; ccache is unavailable on Rocky Linux 10 riscv64 (from PR #21496 commit messages); no native riscv64 runner in upstream CI.

Organizational blockers: no riscv64 test coverage in CI, so regressions can land unnoticed; release pipeline changes (#21496) not accepted.

Acceptance probability: Data not available as a quantified figure. Evidence of openness: #16549 and #27669 were merged, and the platform fix was cherry-picked into v2.0.1. Evidence of reluctance: #21494 closed with a "wait" position.

## 13. Readiness Assessment

- **Color:** yellow (build-only-ci)
- **Release provider:** RISE

Justification: Upstream has a riscv64 job in [DockerTests.yml](https://github.com/duckdb/duckdb/blob/main/.github/workflows/DockerTests.yml) (read at commit 9e46e0a0, 2026-12-04). It cross-compiles with g++-13 on an x86 ubuntu-24.04 runner and runs the binary under QEMU. The job only runs `PRAGMA platform;`, never the test suite, and it is `allow-failure: true`, so by the CI evidence rule it is build-only and the grade is yellow. Upstream publishes no riscv64 artifact: [PyPI duckdb 2.0.1](https://pypi.org/pypi/duckdb/json) has no riscv64 wheel, and the riscv64 release PR [#21496](https://github.com/duckdb/duckdb/pull/21496) has no merge evidence. The only riscv64 wheels come from RISE ([python-wheels](https://github.com/riseproject-dev/python-wheels)), so release is provided by RISE, not upstream. DuckDB is a general-purpose database engine, so the optimization modifier does not apply. Its source has no RISC-V-specific optimized code, only platform detection in platform.hpp.

Pending work that could change the grade:

- Platform detection fix [#27669](https://github.com/duckdb/duckdb/pull/27669) merged 2026-10-22 and shipped in v2.0.1 by cherry-pick, so extension auto-install now asks for linux_riscv64. Whether extensions.duckdb.org serves linux_riscv64 builds is unverified.
- Request [#21494](https://github.com/duckdb/duckdb/issues/21494) for official riscv64 release binaries and wheels is closed, and its linked PR #21496 shows no merge evidence (merge state unverified).
- RISE builds riscv64 manylinux wheels for duckdb (1.5.5, 1.5.6, a 2.0.0 entry) and duckdb-cli (1.5.6) in python-wheels, issue [#3](https://github.com/riseproject-dev/python-wheels/issues/3). The RISE index lags upstream, which is at 2.0.1.
- Upgrading to blue would need upstream CI that runs the test suite on riscv64. Upgrading to green would also need upstream-published riscv64 artifacts.

Caveats: dependency graph data is not available, upstream GitHub release assets and some issue text are not verified, and there is no Ubuntu 26.04 duckdb package (name search of resolute only).

## 14. Investment Analysis

Already done by RISE: python-wheels builds duckdb and duckdb-cli riscv64 wheels on RISE runners (issue #3, PRs #395, #439, #2470, #4352). Funding for DuckDB specifically was not confirmed. No dedicated RISE blog post exists for DuckDB. Effort figures below are estimates by the author, not derived from findings.

### 14.1 Functional Enablement

Verify that extensions.duckdb.org serves linux_riscv64 (or add builds), and confirm v2.0.1 behavior on riscv64 hardware. Keep RISE wheels current with upstream 2.0.x. Upstream release binary support is deferred by maintainers, so the realistic route is RISE-hosted artifacts.

### 14.2 Performance Optimization

No riscv64 benchmark exists. First step is a baseline against arm64 on the same workload. RVV paths in vendored zstd, snappy, lz4 and mbedtls are absent; the engine itself has no per-arch SIMD, so gains would come from compiler flags (for example enabling the V extension in architecture_flags.cmake) and the vendored libraries. Any such flag change is a proposal, not a finding.

### 14.3 CI/CD Infrastructure

Replace the QEMU smoke job with a native riscv64 run of the test suite. #21494 reports the RISE-runner suite run was cancelled after 6 hours, so a sharded or reduced subset is likely needed. Upstream must accept it; the maintainer position of 2026-03-24 suggests a nightly or non-blocking job is the realistic scope.

### 14.4 Ecosystem Enablement

Track RISE wheel versions against upstream. Check downstream packages that depend on duckdb (listed in Section 10).

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Verify and fix extension availability for linux_riscv64 | 2 | RISE / upstream | High |
| Functional | Keep RISE duckdb wheels in sync with 2.0.x | 1 | RISE | Medium |
| Performance | Baseline benchmark riscv64 vs arm64 | 2 | RISE / member | Medium |
| Performance | RVV enablement in vendored libraries and compiler flags | 8 | Member / upstream | Low |
| CI/CD | Native riscv64 test-suite job (nightly, non-blocking) | 3 | RISE / upstream | High |
| Ecosystem | Verify downstream data-stack wheels against RISE duckdb | 2 | RISE | Low |

## 15. References

- [duckdb/duckdb repository](https://github.com/duckdb/duckdb)
- [DuckDB homepage](https://duckdb.org/)
- [DuckDB Foundation](https://duckdb.foundation)
- [DockerTests.yml](https://github.com/duckdb/duckdb/blob/main/.github/workflows/DockerTests.yml)
- [Issue #21494](https://github.com/duckdb/duckdb/issues/21494)
- [PR #21496](https://github.com/duckdb/duckdb/pull/21496)
- [PR #21802](https://github.com/duckdb/duckdb/pull/21802)
- [PR #27669](https://github.com/duckdb/duckdb/pull/27669)
- [PR #16549](https://github.com/duckdb/duckdb/pull/16549)
- [PR #19962](https://github.com/duckdb/duckdb/pull/19962)
- [Issue #27881](https://github.com/duckdb/duckdb/issues/27881)
- [Issue #1098](https://github.com/duckdb/duckdb/issues/1098)
- [Commit 802b3d4c4f4](https://github.com/duckdb/duckdb/commit/802b3d4c4f41e2e458f8c9a6a635bdf2e64eb13d)
- [DuckDB build overview](https://duckdb.org/docs/2.0/dev/building/overview.html)
- [DuckDB unofficial and unsupported platforms](https://duckdb.org/docs/current/dev/building/unofficial_and_unsupported_platforms)
- [PyPI duckdb JSON](https://pypi.org/pypi/duckdb/json)
- [RISE GitLab PyPI index for duckdb](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/duckdb/)
- [Ubuntu resolute package search](https://packages.ubuntu.com/search?keywords=DuckDB&suite=resolute&searchon=names&section=all)
- [Arch Linux RISC-V extra repository](https://archriscv.felixc.at/repo/extra/)
- [RISE python-wheels](https://github.com/riseproject-dev/python-wheels)
- [python-wheels issue #3](https://github.com/riseproject-dev/python-wheels/issues/3)
- [python-wheels PR #395](https://github.com/riseproject-dev/python-wheels/pull/395)
- [python-wheels PR #439](https://github.com/riseproject-dev/python-wheels/pull/439)
- [python-wheels PR #2470](https://github.com/riseproject-dev/python-wheels/pull/2470)
- [python-wheels PR #4352](https://github.com/riseproject-dev/python-wheels/pull/4352)
- [build-duckdb.yml](https://github.com/riseproject-dev/python-wheels/blob/main/.github/workflows/build-duckdb.yml)
- [RISE RISC-V Runners: six weeks in](https://riseproject.dev/2026/05/12/rise-risc-v-runners-six-weeks-in/)
- [RISE members](https://riseproject.dev/members/)
- [google/brotli issue #1637](https://github.com/google/brotli/issues/1637)
- [lz4 issue #1633](https://github.com/lz4/lz4/issues/1633)
