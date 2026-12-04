---
title: Apache Arrow
parent: Project Reports
color: orange
dependencies:
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: Ninja
    relation: build-dependency
    criticality: optional
  - name: LLVM
    relation: runtime-dependency
    criticality: optional
  - name: xsimd
    relation: runtime-dependency
    criticality: critical
  - name: googletest
    relation: test-dependency
    criticality: critical
  - name: Boost
    relation: runtime-dependency
    criticality: critical
  - name: Apache Thrift
    relation: runtime-dependency
    criticality: optional
  - name: Protocol Buffers
    relation: runtime-dependency
    criticality: optional
  - name: gRPC
    relation: runtime-dependency
    criticality: optional
  - name: OpenSSL
    relation: runtime-dependency
    criticality: optional
  - name: zlib
    relation: runtime-dependency
    criticality: optional
  - name: zstd
    relation: runtime-dependency
    criticality: optional
  - name: LZ4
    relation: runtime-dependency
    criticality: optional
  - name: snappy
    relation: runtime-dependency
    criticality: optional
  - name: brotli
    relation: runtime-dependency
    criticality: optional
  - name: re2
    relation: runtime-dependency
    criticality: optional
  - name: Abseil
    relation: runtime-dependency
    criticality: optional
  - name: utf8proc
    relation: runtime-dependency
    criticality: optional
  - name: jemalloc
    relation: runtime-dependency
    criticality: optional
  - name: mimalloc
    relation: runtime-dependency
    criticality: optional
  - name: Python
    relation: runtime-dependency
    criticality: optional
  - name: NumPy
    relation: runtime-dependency
    criticality: optional
  - name: Cython
    relation: build-dependency
    criticality: optional
  - name: pytest
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="apache-arrow" %}

# Apache Arrow

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for Apache Arrow<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Apache Arrow is a columnar in-memory data format and a set of libraries (C++, Python, R, Ruby, C GLib, MATLAB, and others) built on it. The C++ library is built with CMake (minimum 3.25, requires a C++20 compiler; the docs say GCC 12 or later is sufficient). PyArrow is built with scikit-build-core and requires numpy>=2.0, cython>=3.1 and Python>=3.11. Gandiva, an optional expression compiler, uses the LLVM JIT. Repository: [apache/arrow](https://github.com/apache/arrow). Homepage: [arrow.apache.org](https://arrow.apache.org/).

Governance: Arrow is an Apache Software Foundation top-level project under the Apache License 2.0. Per [the committers page](https://arrow.apache.org/committers/), decisions are community-led consensus, independent of commercial influence. The PMC votes on releases and on inviting committers. The PMC Chair is Antoine Pitrou (QuantStack). PMC members and committers come from many organizations (for example QuantStack, ClearCode, Columnar, Posit, InfluxData, Apple, Databricks, Hugging Face, LanceDB, NVIDIA, Google, Arm, Microsoft, IBM, Alibaba, ByteDance, Huawei, Amazon). No single vendor dominates. The arrow.apache.org site names no corporate sponsors, only an ASF Donate link.

RISE: Apache Arrow / ASF is not a RISE member per [the RISE members page](https://riseproject.dev/members/). Google and NVIDIA are RISE Premier members and employ Arrow PMC members or committers, but that is not a project-level tie.

Community stance on new ports: not documented. Practical evidence: the 2022 riscv64 build fix was a small CMake change reviewed and merged by the PMC Chair, and later riscv64 fixes (Go, Gandiva, quantile tests) were accepted from downstream distro and community contributors. In [PR #49556](https://github.com/apache/arrow/pull/49556), pitrou raised a long-term maintenance concern because no active maintainer has RISC-V hardware. Stance: accepts small contributed fixes, no official support commitment or CI.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2017-10-09 | Issue #17667, cross-compiling for RISC-V with GCC 7.2 fails (closed; body not read) | [#17667](https://github.com/apache/arrow/issues/17667) |
| 2022-08-16 | Issue #32706 (ARROW-17440): C++ does not build natively on riscv64 because CMAKE_SYSTEM_PROCESSOR was unrecognized on Arch riscv64 and the CPU flag defaulted to x86 | [#32706](https://github.com/apache/arrow/issues/32706) |
| 2022-08-17 | PR #13902 merged (commit 050876c5b502), adds the riscv64 branch to SetupCxxFlags.cmake; milestone 10.0.0 | [#13902](https://github.com/apache/arrow/pull/13902), [ARROW-17440](https://issues.apache.org/jira/browse/ARROW-17440) |
| 2023-03-22 | PR #34647 merged (commit ce0d20c06a), Go transpose_ints fix for riscv64-freebsd | [#34647](https://github.com/apache/arrow/pull/34647) |
| 2026-03-19 | Issue #49555 and draft PR #49556 for riscv64 manylinux PyArrow wheels | [#49555](https://github.com/apache/arrow/issues/49555), [#49556](https://github.com/apache/arrow/pull/49556) |
| 2026-08-15 | PR #50799 merged (commit f64e90ac83), fixes Gandiva JIT relocation error on riscv64 (issue #50862); milestone 26.0.0 | [#50799](https://github.com/apache/arrow/pull/50799), [#50862](https://github.com/apache/arrow/issues/50862) |
| 2026-09-15 | Issue #51334 and PR #51340 open RVV support and dynamic dispatch | [#51334](https://github.com/apache/arrow/issues/51334), [#51340](https://github.com/apache/arrow/pull/51340) |
| 2026-09-29 | PR #51493 merged: bpacking left shift by full lane width fixed; a comment names LoongArch LSX/LASX and "probably RISC-V with RVV" as affected | [#51493](https://github.com/apache/arrow/pull/51493) |
| 2026-11-12 | Issue #55573 opened for RVV128/RVV256 unpack kernels | [#55573](https://github.com/apache/arrow/issues/55573) |
| 2026-11-24 | PR #55744 merged (commit 391be251d3f1), quantile tests allow 1 ULP; RISC-V cited as motivation | [#55744](https://github.com/apache/arrow/pull/55744) |

Key contributors: Felix Yan (Arch Linux) authored the first riscv64 commit, with Yibo Cai (Arm) as lead author and Antoine Pitrou as merger. Dominique Belhachemi (domibel, apparently a Debian packager; affiliation not verified) fixed Gandiva. Bruno Verachten (gounthar) drives the wheel work, with Ludovic Henry (RISE TSC Co-Chair) supplying runners. zhanchangbao-sanechips drives RVV. Cryolitia diagnosed the quantile fix.

Is it fully upstream? The riscv64 build recognition and the correctness fixes are upstream. RVV support, riscv64 wheels and riscv64 CI are not merged. First-commit data come from a local clone of main. Data not available: GitHub API metadata for this repository.

## 3. Upstream Support Tier

No formal tier policy exists. No PLATFORMS.md, SUPPORT.md or docs/platforms/ file is in the repo root, and grep for "tier" in docs/source/status.rst and docs/source/developers/cpp/building.rst returned nothing. Tested platforms are implicit from CI.

Evidence on a 2026-12-04 clone of main (HEAD 33480b9764f2): a case-insensitive "riscv" search of all 26 workflows in .github/workflows, ci/, compose.yaml and dev/tasks returned zero hits. The only in-tree riscv64 support is [SetupCxxFlags.cmake](https://github.com/apache/arrow/blob/main/cpp/cmake_modules/SetupCxxFlags.cmake) lines 39-40.

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI in apache/arrow | Yes (ubuntu-latest, Windows, macOS) | Yes (ubuntu-24.04-arm in cpp.yml, cpp_extra.yml, verify_rc.yml, package_linux.yml) | None |
| SIMD dispatch level | SSE4.2/AVX2/AVX512 | NEON, SVE | None (RVV in open PR #51340) |
| Official release assets | Distro packaging tarballs (almalinux amd64) | Distro packaging tarballs (almalinux arm64) | None seen (only 12 of 241 assets visible) [NEEDS VERIFICATION] |
| PyPI wheels | Yes | Yes | None (no riscv filename in 1736 pyarrow files) |
| Release-blocking | Not documented | Not documented | No |

Sources: [releases page](https://github.com/apache/arrow/releases), [PyPI pyarrow](https://pypi.org/project/pyarrow/).

## 4. Technical Architecture and RISC-V-Specific Subsystems

No first-party RISC-V source files exist: no arch/riscv directory, no .S or .s files, no riscv-named files (`git ls-files | grep -i -E 'riscv|rvv'` returns nothing). riscv strings appear only in the files below.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Build CPU flag (SetupCxxFlags.cmake:39-40) | x86 branch (line 49) | aarch64 branch (line 139) | Name only, `ARROW_CPU_FLAG "riscv64"`; no -march block |
| Runtime SIMD dispatch (dispatch_internal.h, cpu_info.cc) | SSE4.2/AVX2/AVX512 | NEON, SVE/SVE128/256/512 | Missing; RVV in open [PR #51340](https://github.com/apache/arrow/pull/51340) |
| Bit-packing (bpacking_simd_*) | AVX2/AVX512, xsimd | NEON via xsimd | Scalar; RVV128/256 kernels proposed |
| Compute kernels (aggregate, hash, join, key map, bloom filter) | AVX2/AVX512 files (15 x86 files by name) | NEON where present | Scalar fallback |
| Byte-stream-split, Parquet level comparison | SSE4.2/AVX2 | NEON | Scalar |
| Gandiva LLVM JIT | LLVM x86 backend | LLVM AArch64 backend | Works since PR #50799 (LLVM generates the code; no Arrow backend) |
| Vendored xxhash.h | SIMD variants | NEON | RVV 1.0 branch (XXH_RVV, lines ~3876, 4016, 5835-5960), compiled only if the compiler defines `__riscv_vector` |
| Vendored fast_float, double-conversion | Detected | Detected | Word-size macro (`__riscv_xlen`) and IEEE-754 macro only |
| Hand-written assembly | None found | None found | None |

ISA extensions: the vendored xxHash RVV code uses RVV 1.0 (vsetvl_e64m2, vle64, vxor, vmul, vrgather, LMUL=2 u64 types). No Zba or Zbb use. This is third-party code and not an Arrow-authored optimization.

The riscv/arm counts above are grep matches and approximate. Overall quality on riscv64: scalar portable C++.

## 5. Build System, Cross-Compilation, and Toolchain

- Toolchain: C++20 compiler (docs: "On Linux, gcc 12 and higher should be sufficient"), CMake >= 3.25 (cpp/CMakeLists.txt line 18), make or ninja. SetupCxxFlags.cmake sets CMAKE_CXX_STANDARD 20 and errors on a lower value. Reason: C++20 usage, no riscv64-specific reason is documented. Source: [building.rst](https://github.com/apache/arrow/blob/main/docs/source/developers/cpp/building.rst).
- RAM: about 1 GB minimal, 4 GB minimal debug with tests, 8 GB full build (same doc).
- Native build (generic procedure; no riscv64-specific commands exist in Arrow's docs): `cd arrow/cpp && mkdir build && cd build && cmake .. -GNinja -DCMAKE_BUILD_TYPE=Release && ninja`. CMAKE_SYSTEM_PROCESSOR autodetects as riscv64 on a riscv64 host.
- Cross build (inference, not from Arrow docs, not run): use a custom toolchain file setting CMAKE_SYSTEM_NAME Linux and CMAKE_SYSTEM_PROCESSOR riscv64, pass `-DARROW_CPU_FLAG=riscv64`. No Arrow toolchain file exists. Unknown processors hit `FATAL_ERROR "Unknown system processor"`.
- SIMD options: ARROW_SIMD_LEVEL DEFAULT resolves to NONE on riscv64. ARROW_RUNTIME_SIMD_LEVEL default MAX resolves to nothing. No RVV level exists on main.
- Options: ARROW_GANDIVA needs LLVM; riscv64 Gandiva tests needed the PR #50799 fix, so use `-DARROW_GANDIVA=OFF` on older sources. ARROW_MIMALLOC default ON; disabling it if it fails is unverified on riscv64. ARROW_JEMALLOC default OFF.
- QEMU: none used in the Arrow repo. No riscv64 Dockerfile exists in ci/docker.
- Evidence of native builds: C++ built in 1h13m on a BananaPi F3 (SpacemiT K1, GCC 14.2.0) per [issue #49555](https://github.com/apache/arrow/issues/49555). Debian builds 26.0.1-1 natively on riscv64 ([buildd](https://buildd.debian.org/status/package.php?p=apache-arrow&suite=sid)).
- Known failures: #32706 (fixed), #50862 (fixed), quantile tests (fixed, see Section 11). Ubuntu's riscv64 build of 23.0.1-9 failed ([Launchpad build](https://launchpad.net/ubuntu/+source/apache-arrow/23.0.1-9/+build/32509294)); cause not read.
- Not verified: no riscv64 build was executed for this report.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Core C++, compute, IPC, Parquet | Optimized | Optimized | Functional, scalar |
| Gandiva (LLVM JIT) | Yes | Yes | Yes since PR #50799 (merged 2026-08-15) |
| PyArrow from source | Yes | Yes | Yes (builds and imports on BananaPi F3, 24.0.0a1.dev1) |
| PyArrow PyPI wheels | Yes | Yes | No upstream; RISE index lists PyArrow (see Section 10) |
| Flight, S3 and other optional components | Not researched | Not researched | Data not available: not checked for riscv64 |

Functional gaps: no upstream riscv64 wheels, no riscv64 CI.

Performance gaps: SIMD-accelerated paths (bit-packing, hash, join, aggregate, bloom filter, byte-stream-split) run scalar. Data not available: no riscv64 vs arm64/amd64 benchmark. The only measured data is from [PR #51340](https://github.com/apache/arrow/pull/51340): a Sophgo SG2044 with GCC 14.3.1, scalar vs RVV bit-packing unpack, 90 cases per platform. VLEN=128 geomean 1.90x (best 7.84x, Uint16/8-bit/batch=512, 1 regression at 0.95x); VLEN=256 geomean 1.71x (best 6.98x, 0 regressions). Uint64 with 1-2 bit packing is at parity or slower on VLEN=256 and uses scalar fallbacks. Single source, author-reported [NEEDS VERIFICATION].

Security hardening gaps: Data not available: not searched.

NaN / floating-point: no riscv64 NaN issue found (no matching issues were found). A floating-point rounding difference was found in quantile tests ([#55744](https://github.com/apache/arrow/pull/55744)): kernel output may differ from the textbook computation on some architectures (such as RISC-V) or with -fma on x86. Fixed by allowing 1 ULP.

## 7. CI/CD Infrastructure

No riscv64 CI exists upstream. A case-insensitive search of all 26 workflows, ci/, compose.yaml and dev/tasks (including tasks.yml, linux-packages, python-wheels) found zero riscv hits. No riscv64 runner and no QEMU/binfmt use exist in workflows. Runners in use: ubuntu-latest, ubuntu-24.04-arm, a RunsOn x86 spot instance (x8i.2xlarge), Windows and macOS.

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| GitHub Actions C++ job | Yes | Yes (ubuntu-24.04-arm) | None |
| Wheel/packaging jobs | Yes | Yes (package_linux.yml) | None (draft PR #49556) |
| Hardware | GitHub hosted | GitHub hosted arm | None upstream |

Pending: [PR #49556](https://github.com/apache/arrow/pull/49556) (draft) adds vcpkg riscv64 triplets, a compose.yaml wheel service and an `ubuntu-24.04-riscv` RISE runner mapping. Findings from its thread:
- pitrou asked for a regular C++ riscv64 CI job first (via archery docker and compose.yaml).
- On 2026-03-23 the Docker-based C++ build on a RISE runner took about 4h (including about 20 min apt) and all 59 test binaries crashed in about 2s each, possibly SIGILL (unconfirmed).
- install_minio.sh fails on unknown architectures under `set -u`; Docker 26.1.5 has a BuildKit bug (workaround DOCKER_BUILDKIT=0).
- raulcd asked whether the RISE runner GitHub App needs ASF INFRA review. luhenry stated repo-level read-only Actions/Metadata permissions and org-level self-hosted runner read/write.
- On 2026-04-10 luhenry said he does not expect a merge on current hardware; 2-3x faster hardware was expected May-June 2026. No post-April update is visible; last dated activity is 2026-11-10 (label removal).

Debian CI does run Arrow riscv64 tests ([ci.debian.net](https://ci.debian.net/packages/a/apache-arrow/testing/riscv64/73993088/)), which is outside the Arrow repo. Limitations: CI results of PR branches were not visible, and nightly crossbow results cannot be seen from repository files.

## 8. Distribution and Release Status

| Channel | riscv64 status | Source |
|---|---|---|
| PyPI pyarrow (latest 26.0.1) | None; no riscv filename in 1736 files | [PyPI](https://pypi.org/project/pyarrow/) |
| GitHub release assets (26.0.1, 241 assets) | No riscv64 asset among 12 visible; remaining hidden [NEEDS VERIFICATION] | [releases](https://github.com/apache/arrow/releases) |
| conda-forge | No linux-riscv64 subdir | [anaconda.org](https://anaconda.org/conda-forge/pyarrow/files) |
| Debian sid and forky | libarrow-dev 26.0.1-1 built for riscv64, state "Installed" | [buildd](https://buildd.debian.org/status/package.php?p=apache-arrow&suite=sid), [packages.debian.org](https://packages.debian.org/sid/libarrow-dev) |
| Ubuntu 26.04 (resolute) | Not available: 23.0.1-9 on amd64, arm64, ppc64el only; Launchpad riscv64 build failed | [packages.ubuntu.com](https://packages.ubuntu.com/resolute/libarrow-dev), [Launchpad](https://launchpad.net/ubuntu/+source/apache-arrow/23.0.1-9/+build/32509294) |
| Arch Linux RISC-V | arrow 26.0.1-1 and python-pyarrow 26.0.1-1 | [repo listing](https://archriscv.felixc.at/repo/extra/) |
| Alpine (v3.20 to edge) | apache-arrow, libarrow, apache-arrow-dev; edge build 2025-12-25 | [Alpine](https://pkgs.alpinelinux.org/package/edge/community/riscv64/apache-arrow) |
| Gentoo | dev-libs/apache-arrow marked ~riscv (testing) | [Gentoo](https://packages.gentoo.org/package/dev-libs/apache-arrow) |
| RISE Python index | PyArrow listed in a RISE blog post; not independently verified | [RISE post](https://riseproject.dev/2026/11/23/python-on-risc-v-1500-packages-and-counting/) |

Note: the PyPI name `apache-arrow` does not exist (404); the package is `pyarrow`. Debian riscv64 patch status was not checked.

What a user must do: install the distro package on Debian sid/forky or Arch RISC-V, use the RISE index for the PyArrow wheel (`--extra-index-url https://pypi.riseproject.dev/simple --prefer-binary`, per the RISE post) [NEEDS VERIFICATION], or build from source (about 1h13m for C++ on a BananaPi F3). Ubuntu 26.04 users must build from source.

## 9. Dependencies

Dependency data is taken from packages.ubuntu.com (resolute = 26.04) and upstream issue trackers. Dependency-graph data is not available. "Data not available" means not checked. "Build/test" cells for packaged items reflect Ubuntu 26.04 package presence for riscv64, not CI that was run.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| CMake | build-dependency, critical | Data not available: not researched | Data not available | Data not available | Data not available |
| Ninja | build-dependency, optional | Data not available: not researched | Data not available | Data not available | Data not available |
| LLVM | runtime-dependency, optional (Gandiva JIT) | libllvm21 1:21.1.8-6ubuntu1 in Ubuntu 26.04 riscv64 | Gandiva regression fixed by PR #50799; many open LLVM RISCV issues (search total 832, e.g. #244988 -Os miscompile with rv64gcv, 2026-11-22) | In Ubuntu | Arrow-side needs JITLink PIC; no other blocker known |
| xsimd | runtime-dependency, critical | libxsimd-dev 14.0.0-6ubuntu1 in Ubuntu riscv64 (Arrow bundles 14.3.0; one source says 14.2.0, discrepancy) | Unknown | In Ubuntu | xtensor-stack/xsimd#1275 (open, 2026-03-18, "Failing to build riscV/rvv"), #954 (open, riscv64/s390x aligned_mode error, 2023) |
| googletest | test-dependency, critical | Data not available: not researched | Data not available | Data not available | Data not available |
| Boost | runtime-dependency, critical | libboost-dev 1.90.0.1ubuntu3 in Ubuntu riscv64 | Unknown | In Ubuntu | None checked; see report project-reports/boost.md |
| Apache Thrift | runtime-dependency, optional | libthrift-dev 0.22.0-3ubuntu1 in Ubuntu riscv64 | Unknown | In Ubuntu | Not searched |
| Protocol Buffers | runtime-dependency, optional | libprotobuf-dev 3.21.12-15ubuntu1.1 in Ubuntu riscv64 | Unknown | In Ubuntu | Not searched |
| gRPC | runtime-dependency, optional (Flight) | libgrpc++-dev 1.51.1-8ubuntu1 in Ubuntu riscv64 | Unknown | In Ubuntu | Not searched |
| OpenSSL | runtime-dependency, optional | libssl-dev 3.5.5-1ubuntu3.7 in Ubuntu riscv64 (S3 path uses bundled aws-lc v1.71.0) | Unknown | In Ubuntu | aws-lc riscv64 not researched |
| zlib | runtime-dependency, optional | zlib1g-dev 1:1.3.1 in Ubuntu riscv64 | Unknown | In Ubuntu | None checked |
| zstd | runtime-dependency, optional | libzstd-dev 1.5.7+dfsg-3 in Ubuntu riscv64 (bundled 1.6.0) | Unknown | In Ubuntu | None found; Not verified: issues not checked |
| LZ4 | runtime-dependency, optional | liblz4-dev 1.10.0-8 in Ubuntu riscv64 | Unknown | In Ubuntu | lz4#1633 closed (RVV optimization proposal) |
| snappy | runtime-dependency, optional | libsnappy-dev 1.2.2-2 in Ubuntu riscv64 | Unknown | In Ubuntu | No issues found (search total 0) |
| brotli | runtime-dependency, optional | libbrotli-dev 1.2.0-3ubuntu0.1 in Ubuntu riscv64 | Unknown | In Ubuntu | google/brotli#1637 (open 2026-11-27, request to enable RISE riscv64 runner); see project-reports/brotli.md |
| re2 | runtime-dependency, optional | libre2-dev 20250805-1build3 in Ubuntu riscv64 | Unknown | In Ubuntu | No issues found (search total 0) |
| Abseil | runtime-dependency, optional | libabsl-dev 20260107.0-4 in Ubuntu riscv64 (bundled 20260817.0) | abseil#2002 (open 2026-02-03): hashtablez_sampler and cordz_sample_token tests fail on riscv64-linux-gnu | In Ubuntu | abseil#2002, #1702 (open, 2024, link with riscv64 toolchain); see project-reports/abseil-cpp.md |
| utf8proc | runtime-dependency, optional | libutf8proc-dev 2.10.0-2 in Ubuntu riscv64 | Unknown | In Ubuntu | None checked |
| jemalloc | runtime-dependency, optional | libjemalloc-dev 5.3.0-4 in Ubuntu riscv64 | Unknown | In Ubuntu | jemalloc#2399 (open, 2023, cross build question) |
| mimalloc | runtime-dependency, optional | libmimalloc-dev 3.2.8+ds-2 in Ubuntu riscv64 (bundled v3.4.1) | Unknown | In Ubuntu | microsoft/mimalloc#1497 (closed 2026-11-16, riscv64gc build failure in a Rust wrapper context) |
| Python | runtime-dependency, optional | Data not available: not researched | Data not available | Data not available | Data not available |
| NumPy | runtime-dependency, optional | Data not available: not researched (pyproject requires numpy>=2.0) | Data not available | RISE post lists NumPy among riscv64 wheels [NEEDS VERIFICATION] | Data not available |
| Cython | build-dependency, optional | Data not available: not researched | Data not available | Data not available | Data not available |
| pytest | test-dependency, optional | Data not available: not researched | Data not available | Data not available | Data not available |

Additional dependencies found (not in the required list): c-ares (libc-ares-dev 1.34.6-1ubuntu0.2 in Ubuntu riscv64), simdjson (libsimdjson-dev 4.2.4-1 in Ubuntu riscv64, bundled v5.2.0; no riscv64 issues found), bzip2 (libbz2-dev 1.0.8-6ubuntu0.1 in Ubuntu riscv64; see project-reports/bzip2.md). Not researched: AWSSDK, Azure SDK, google-cloud-cpp, opentelemetry-cpp, orc, Substrait, nlohmann_json, RapidJSON, uriparser, gflags, glog, benchmark.

Deep-dive (SIMD, JIT, numerics): xsimd is the SIMD abstraction Arrow uses and the proposed RVV detection in [PR #51340](https://github.com/apache/arrow/pull/51340) depends on it (reviewers asked for xsimd cpu_features). The open xsimd RVV build issue #1275 is a risk to that path. LLVM supplies the Gandiva JIT code generation and carries many open RISCV issues. Dependency 2-3 level recursion was not performed.

## 10. Ecosystem Status

Arrow is a dependency of the Python data stack (pandas and polars use PyArrow, per [issue #49555](https://github.com/apache/arrow/issues/49555), which also cites about 275M monthly PyPI downloads [NEEDS VERIFICATION]).

- Upstream: no riscv64 wheels on PyPI (1736 pyarrow files, none riscv). [PR #49556](https://github.com/apache/arrow/pull/49556) is a stalled draft.
- RISE: the [2026-11-23 RISE post](https://riseproject.dev/2026/11/23/python-on-risc-v-1500-packages-and-counting/) lists PyArrow among more than 1,500 riscv64 wheels on pypi.riseproject.dev. RISE's python-wheels repo has docs/packages/pyarrow.yaml, and merged PRs for "pyarrow: Add version 26.0.0" (#2850, merged 2026-10-12) and "Add version 16.1.0" (#3318, merged 2026-11-02). Not verified: the contents of these files and PR bodies, so whether wheels are actually published and at which versions is unverified [NEEDS VERIFICATION].
- Arrow-adjacent RISE wheel PRs: nanoarrow (#3350, merged 2026-10-19), arrow-odbc, arro3-compute, pgpq, lance-context, vortex-data, databend-driver, wren-core-py; patches for datafusion and ladybug exist. Source: [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels) (PR titles only; contents not verified) [NEEDS VERIFICATION].
- The old GitLab wheel builder page does not list Arrow or pyarrow.
- Other language bindings (R, Ruby, Java, Go, Rust): Data not available for riscv64, except the Go riscv64-freebsd fix (PR #34647). RISE also tracks a Java arrow-c-data port (LR_00_009), with no scope or funding details readable.
- Arch RISC-V ships python-pyarrow 26.0.1-1 and Debian builds the C++ library.

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#50862](https://github.com/apache/arrow/issues/50862) | Gandiva fails at runtime on riscv64 | Closed 2026-08-16 | High (correctness, JIT failure) | R_RISCV_HI20 relocation out of range; regression from #49063; fixed by [#50799](https://github.com/apache/arrow/pull/50799) (PIC_ relocation model, applied on all architectures) |
| [#12681](https://github.com/apache/arrow/issues/12681) | Test failure in arrow-compute-aggregate-test | Closed 2026-11-24 | Medium (test tolerance) | Quantile FP rounding; fixed by [#55744](https://github.com/apache/arrow/pull/55744). Discrepancy: the issue thread itself reports x86 Arch and Fedora aarch64, and the RISC-V link comes from the PR text |
| [#32706](https://github.com/apache/arrow/issues/32706) | C++ does not build on RISC-V natively | Closed 2022-08-17 | High at the time | Fixed by #13902 |
| [#51492](https://github.com/apache/arrow/issues/51492) / [#51493](https://github.com/apache/arrow/pull/51493) | bpacking left shift by full lane width | Merged 2026-09-29 | High (silent wrong decoding) | Affects LoongArch and "probably" RISC-V with RVV, per a comment; not RISC-V-specific text [NEEDS VERIFICATION] |
| [#49555](https://github.com/apache/arrow/issues/49555) | riscv64 Python wheels | Open | Medium (distribution) | PR #49556 draft |
| [#51334](https://github.com/apache/arrow/issues/51334) | RVV support and dynamic dispatch | Open | Enhancement | PR #51340 |
| [#55573](https://github.com/apache/arrow/issues/55573) | RVV128/256 unpack kernels | Open | Enhancement | No linked PR |
| [#17667](https://github.com/apache/arrow/issues/17667) | Cross-compiling for RISC-V with GCC 7.2 | Closed | Low | Body not read |
| [#34629](https://github.com/apache/arrow/issues/34629) | Go does not build on riscv64-freebsd | Closed | Low | Fixed by #34647 |

Correctness bugs: #50862 (JIT relocation), #12681 (FP rounding in quantile tests), #51493 (shift undefined behavior). Unresolved: all 59 C++ test binaries crashed in about 2s on the RISE runner ([PR #49556](https://github.com/apache/arrow/pull/49556), 2026-03-23); the cause is unconfirmed (possibly SIGILL) and has no issue of its own. No open issue tagged as a RISC-V bug exists in apache/arrow. Related dependency issues are in Section 9.

## 12. Objections and Upstream Blockers

- Stated objection: pitrou, long-term maintenance, no active maintainer has RISC-V hardware, CI debugging is painful ([PR #49556](https://github.com/apache/arrow/pull/49556)). gounthar offered to be the riscv64 point of contact.
- Technical blockers: no regular C++ riscv64 CI job (requested first); all C++ test binaries crashed on the RISE runner; the build took about 4h; install_minio.sh and Docker BuildKit problems; riscv64 manylinux image, vcpkg verification and Crossbow testing still needed ([issue #49555](https://github.com/apache/arrow/issues/49555)).
- Organizational blockers: installing the RISE runner GitHub App in the Apache org may need ASF INFRA review (raulcd, unresolved in the visible thread); small RISE runner pool; luhenry (2026-04-10) does not expect a merge on current hardware.
- RVV: [PR #51340](https://github.com/apache/arrow/pull/51340) has mostly positive review from pitrou ("Looks mostly good to me now", 2026-10-27). Open requests: compile-time vector-size option, macro naming. Review states and CI results were not visible. Author earlier reported unresolved CI failures. Title lacks the required GH- prefix.
- Acceptance probability: no stated policy. Small fixes have been accepted quickly (Gandiva fix in 11 days, quantile fix in 1 day). Wheels and CI are blocked on maintenance and hardware. This is an assessment, not a sourced figure.

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** distro

Justification: Arrow ships compiled code and has no upstream riscv64 CI: a case-insensitive grep of all 26 workflows, ci/, compose.yaml and dev/tasks in a 2026-12-04 clone (HEAD 33480b9764f2) found zero "riscv" hits, and the only in-tree support is the CMake CPU flag in [SetupCxxFlags.cmake](https://github.com/apache/arrow/blob/main/cpp/cmake_modules/SetupCxxFlags.cmake). The release provider is a distro (Debian): sid and forky ship libarrow-dev 26.0.1-1 for riscv64 ([buildd status](https://buildd.debian.org/status/package.php?p=apache-arrow&suite=sid)), and Alpine and Gentoo (~riscv) package it too. Debian riscv64 patch status was not checked, so the distribution floor gives orange, not yellow. Arrow is not an optimization-purpose project. Ubuntu 26.04 does not ship it for riscv64. Confidence is medium. Not verified: GitHub API metadata for apache/arrow and dependency-graph data.

Pending work that could change the grade:
- Open [PR #49556](https://github.com/apache/arrow/pull/49556) (draft, issue #49555) would add riscv64 manylinux PyArrow wheels using RISE runners. It is stalled (see Section 12). If a riscv64 C++ CI job with tests landed, the grade would rise to blue or green.
- Open [PR #51340](https://github.com/apache/arrow/pull/51340) and [issue #51334](https://github.com/apache/arrow/issues/51334) add RVV dispatch plus bit-unpack kernels (geomean 1.90x at VLEN=128). [Issue #55573](https://github.com/apache/arrow/issues/55573) is open for more RVV unpack kernels.
- Gandiva ([PR #50799](https://github.com/apache/arrow/pull/50799)) and the quantile test ([PR #55744](https://github.com/apache/arrow/pull/55744)) fixes are merged.
- RISE's python-wheels repo has a pyarrow entry that was not verified.
- Checking whether Debian carries riscv64-specific patches could move the grade to yellow (clean-distro-build).

## 14. Investment Analysis

What RISE has already done: RISE staff (luhenry) offered runners and permissions for PR #49556, RISE's python-wheels repo has pyarrow entries (unverified), and RISE lists a Java arrow-c-data port item (LR_00_009, funding unknown). No Arrow-specific RISE blog post, RFP or funding was found. Effort figures below are estimates by the author, not sourced.

### 14.1 Functional Enablement

- Diagnose the crash of all 59 C++ test binaries on RISE hardware (possible SIGILL) and get the C++ test suite passing on riscv64.
- Verify Debian riscv64 patch status to determine whether a clean-distro-build grade applies.
- Get the Ubuntu 26.04 riscv64 build failure root-caused (cause not read).

### 14.2 Performance Optimization

- Land RVV dispatch ([PR #51340](https://github.com/apache/arrow/pull/51340)), then RVV kernels beyond bit-packing: hash, aggregate, byte-stream-split, Parquet level comparison, all scalar today.
- Check xsimd RVV build issue #1275 as it affects the detection path.
- Produce riscv64 vs arm64 benchmarks (none exist).

### 14.3 CI/CD Infrastructure

- Add a regular C++ riscv64 CI job (requested by pitrou), using a RISE runner or a self-hosted runner; resolve ASF INFRA app approval; reduce the 4h build by disabling components.

### 14.4 Ecosystem Enablement

- Land riscv64 manylinux PyArrow wheels upstream, or verify and maintain the RISE-index wheel. Retiring the RISE index depends on upstream publishing.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Root-cause the C++ test crashes on RISE runner, get tests passing | 3-5 | RISE / gounthar | Critical |
| Functional | Check Debian riscv64 patches; confirm Ubuntu build failure cause | 1 | RISE distro WG | High |
| CI/CD | Upstream C++ riscv64 CI job (compose.yaml service, runner access, ASF approval) | 4-6 | RISE with Arrow maintainers | Critical |
| Ecosystem | Upstream manylinux riscv64 wheels (PR #49556) after CI exists | 3-4 | gounthar / RISE | High |
| Performance | Support and review RVV dispatch PR #51340 to merge | 2-3 | Community author, vendor reviewer | High |
| Performance | RVV kernels beyond bit-packing (hash, aggregate, byte-stream-split) | 8-12 | Hardware vendor | Medium |
| Performance | riscv64 benchmark baseline vs arm64 | 1-2 | RISE | Medium |

## 15. References

- [apache/arrow repository](https://github.com/apache/arrow)
- [Apache Arrow homepage](https://arrow.apache.org/)
- [Arrow committers and governance](https://arrow.apache.org/committers/)
- [SetupCxxFlags.cmake](https://github.com/apache/arrow/blob/main/cpp/cmake_modules/SetupCxxFlags.cmake)
- [C++ building docs](https://github.com/apache/arrow/blob/main/docs/source/developers/cpp/building.rst)
- [Issue #49555: riscv64 wheels](https://github.com/apache/arrow/issues/49555)
- [PR #49556: riscv64 manylinux wheels](https://github.com/apache/arrow/pull/49556)
- [Issue #51334: RVV support](https://github.com/apache/arrow/issues/51334)
- [PR #51340: RVV dispatch](https://github.com/apache/arrow/pull/51340)
- [Issue #55573: RVV unpack kernels](https://github.com/apache/arrow/issues/55573)
- [Issue #50862: Gandiva riscv64](https://github.com/apache/arrow/issues/50862)
- [PR #50799: Gandiva fix](https://github.com/apache/arrow/pull/50799)
- [Issue #12681: quantile test failure](https://github.com/apache/arrow/issues/12681)
- [PR #55744: quantile ULP workaround](https://github.com/apache/arrow/pull/55744)
- [PR #51493: bpacking shift fix](https://github.com/apache/arrow/pull/51493)
- [Issue #32706: native RISC-V build](https://github.com/apache/arrow/issues/32706)
- [PR #13902: Support RISC-V architecture](https://github.com/apache/arrow/pull/13902)
- [Jira ARROW-17440](https://issues.apache.org/jira/browse/ARROW-17440)
- [Issue #34629: Go riscv64-freebsd](https://github.com/apache/arrow/issues/34629)
- [PR #34647: Go transpose_ints fix](https://github.com/apache/arrow/pull/34647)
- [Issue #17667: GCC 7.2 cross-compile](https://github.com/apache/arrow/issues/17667)
- [Arrow GitHub releases](https://github.com/apache/arrow/releases)
- [PyPI pyarrow](https://pypi.org/project/pyarrow/)
- [conda-forge pyarrow files](https://anaconda.org/conda-forge/pyarrow/files)
- [Debian buildd status for apache-arrow](https://buildd.debian.org/status/package.php?p=apache-arrow&suite=sid)
- [Debian libarrow-dev](https://packages.debian.org/sid/libarrow-dev)
- [Debian CI riscv64 log](https://ci.debian.net/packages/a/apache-arrow/testing/riscv64/73993088/)
- [Ubuntu resolute libarrow-dev](https://packages.ubuntu.com/resolute/libarrow-dev)
- [Launchpad riscv64 build of apache-arrow 23.0.1-9](https://launchpad.net/ubuntu/+source/apache-arrow/23.0.1-9/+build/32509294)
- [Arch Linux RISC-V extra repo](https://archriscv.felixc.at/repo/extra/)
- [Alpine apache-arrow riscv64](https://pkgs.alpinelinux.org/package/edge/community/riscv64/apache-arrow)
- [Gentoo dev-libs/apache-arrow](https://packages.gentoo.org/package/dev-libs/apache-arrow)
- [RISE members](https://riseproject.dev/members/)
- [RISE post: Python on RISC-V, 1500 packages](https://riseproject.dev/2026/11/23/python-on-risc-v-1500-packages-and-counting/)
- [RISE python-wheels repository](https://github.com/riseproject-dev/python-wheels)
- [RISE LR_00_009 arrow-c-data port](https://lf-rise.atlassian.net/wiki/spaces/HOME/pages/8590834/LR_00_009+Port+org.apache.arrow+arrow-c-data)
