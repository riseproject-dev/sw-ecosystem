---
title: Apache ORC
parent: Project Reports
color: orange
dependencies:
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: zstd
    relation: runtime-dependency
    criticality: critical
  - name: LZ4
    relation: runtime-dependency
    criticality: critical
  - name: snappy
    relation: runtime-dependency
    criticality: critical
  - name: zlib
    relation: runtime-dependency
    criticality: critical
  - name: protobuf
    relation: runtime-dependency
    criticality: critical
  - name: googletest
    relation: test-dependency
    criticality: critical
  - name: OpenJDK
    relation: runtime-dependency
    criticality: optional
  - name: Maven
    relation: build-dependency
    criticality: optional
  - name: zstd-jni
    relation: runtime-dependency
    criticality: optional
  - name: lz4-java
    relation: runtime-dependency
    criticality: optional
  - name: snappy-java
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="apache-orc" %}

# Apache ORC

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for Apache ORC<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Apache ORC is a columnar file format for Hadoop-style workloads, with a C++ library and a Java library. It is a top-level Apache Software Foundation project under Apache License v2 ([ORC homepage](https://orc.apache.org/)). Governance is the standard ASF PMC model (inferred; the site gives no ORC-specific governance detail). The [develop page](https://orc.apache.org/develop/) states "We have committers from many different companies" and that ORC uses Commit-Then-Review.

Committers involved in the RISC-V work are dongjoon-hyun, ffacs and wgtmac. Their company affiliations were not established. Data not available: the full ORC committer/PMC list (only partly verified), and top-contributor analysis.

Community stance on new ports: receptive but cautious. Maintainers reviewed and merged the RISC-V build and CPU detection PR about 17 days after it was opened, asked about CI and long-term maintenance, and accepted the contributor's maintenance commitment. They reverted the RISC-V CI job after it broke CI (see Section 2). The orc.apache.org homepage does not mention RISC-V.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2025-07-19 | Issue 2334: cross-compiling ORC from x86_64 to riscv64 on NixOS fails CMake try_run() checks HAS_PRE_1970 and HAS_POST_2038. Workaround: set both _EXITCODE variables to 0. | [issue 2334](https://github.com/apache/orc/issues/2334) |
| 2025-09-17 | Issue 2334 closed by dongjoon-hyun on the basis of the workaround. No ORC code change linked. | [issue 2334](https://github.com/apache/orc/issues/2334) |
| 2026-06-11 | PR 2639 (ORC-2178, RISC-V build system and CPU detection) opened. wgtmac asks about CI and maintenance. | [PR 2639](https://github.com/apache/orc/pull/2639) |
| 2026-06-16 | PR 2644 (ORC-2179, RISC-V Docker image and GitHub Actions) opened. dongjoon-hyun requests Ubuntu 26.04. | [PR 2644](https://github.com/apache/orc/pull/2644) |
| 2026-06-17 | ffacs flags that the ISA-string check for 'v' is always true; author switches to getauxval(AT_HWCAP) (commit 6f9361a). | [PR 2639](https://github.com/apache/orc/pull/2639) |
| 2026-06-28 | PR 2639 merged by ffacs (commit 56e88ba). PR 2644 merged (commit [98aab65](https://github.com/apache/orc/commit/98aab65bf6d838bfdee8250ad469861a30a99ff1)). | [PR 2639](https://github.com/apache/orc/pull/2639), [PR 2644](https://github.com/apache/orc/pull/2644) |
| 2026-07-04 | Revert commit [60ff3cfe59](https://github.com/apache/orc/commit/60ff3cfe59) of ORC-2179. | [commit 60ff3cfe59](https://github.com/apache/orc/commit/60ff3cfe59) |
| 2026-07-05 | dongjoon-hyun comments on PR 2644 that the merge caused a CI outage (commit-builder timeout) and that another delivery method is needed. | [PR 2644](https://github.com/apache/orc/pull/2644) |
| 2026-08-10 | PR 2706 (ORC-2216, RVV bit-unpacking for RLEv2) opened. | [PR 2706](https://github.com/apache/orc/pull/2706) |
| 2026-09-15 | apache/arrow#51340 (RVV support in Arrow) cross-references PR 2639. | [PR 2639](https://github.com/apache/orc/pull/2639) |
| 2026-09-21 | PR 2706 merged by wgtmac (commit 4dbfe28). | [PR 2706](https://github.com/apache/orc/pull/2706) |

Discrepancy: the revert commit is dated 2026-07-04 (-07:00) while the PR comment announcing the intent to revert is dated 2026-07-05. This is unreconciled; likely a time zone difference [NEEDS VERIFICATION].

Key contributor: changbao zhan (GitHub zhanchangbao-sanechips) of Sanechips, author of all three RISC-V PRs. The author states the company will maintain the work and plans follow-up RVV PRs. Sanechips is reported to be ZTE-affiliated; this is not verified. ffacs and wgtmac reviewed, dongjoon-hyun reviewed the CI PR.

Is it fully upstream? The build option, CPU detection and RLEv2 RVV kernel are upstream on main. The CI job is not (reverted). There is no master tracking issue in apache/orc; work is tracked in JIRA IDs ORC-2178, ORC-2179 and ORC-2216 (JIRA not verified). The first release containing PR 2639 and PR 2706 is unknown: Data not available. Latest tags are v2.3.1 and v2.3.0.

## 3. Upstream Support Tier

No formal tier or platform policy exists. MAINTAINERS, CODEOWNERS, PLATFORMS.md and SUPPORT.md do not exist on main. RISC-V therefore has no official tier.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI in apache/orc | Yes (ubuntu-latest, ubuntu-24.04, macos, windows runners) | Yes (ubuntu-24.04-arm meson job; arm64 docker image publish) | None. Job added by PR 2644, reverted by 60ff3cfe59 |
| SIMD code | AVX-512 bit-unpacking (opt-in) | None (CPU detection only) | RVV bit-unpacking (opt-in) |
| Official binaries | Source tarballs only | Source tarballs only | Source tarballs only |
| Release-blocking | No policy | No policy | No policy |

Evidence: all seven workflow files under .github/workflows (build_and_test.yml, daily_main.yml, pages.yml, publish_image.yml, publish_snapshot.yml, sanitizer_test.yml, stale.yml) contain no riscv reference. Upstream ships source releases only ([downloads.apache.org/orc](https://downloads.apache.org/orc/) lists orc-2.1.4, 2.2.2, 2.3.0, 2.3.1).

## 4. Technical Architecture and RISC-V-Specific Subsystems

Only one SIMD kernel exists for any non-scalar architecture: RLEv2 integer bit-unpacking. No assembly, JIT or crypto exists on any architecture. No RISC-V-specific code exists in java/.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| RLEv2 bit-unpacking | AVX-512 intrinsics (BpackingAvx512.cc 2588 lines, BpackingAvx512.hh 155, BitUnpackerAvx512.hh 484) | Scalar | RVV 1.0 intrinsics (BpackingRvv.cc 440 lines, BpackingRvv.hh 69). Partial |
| CPU feature detection | Yes | Shared CpuInfoUtil.cc | Linux only: getauxval(AT_HWCAP) with HWCAP_RISCV_RVV, plus /proc/cpuinfo ISA parse (CpuInfoUtil.cc lines 386-446) |
| Dispatch | Runtime dispatch | Scalar | DispatchLevel::RVV in Dispatch.hh, registered in RleDecoderV2.cc under ORC_HAVE_RUNTIME_RVV |
| Other hot paths (writers, encoders, compression glue, other decoders) | Scalar | Scalar | Scalar |
| Hand-tuned assembly | Missing | Missing | Missing |

RVV kernel details (local clone of b168428, 2026-12-01):
- ISA: RVV 1.0 via `-march=rv64gcv`. No Zba, Zbb, Zvbb or vector crypto.
- Intrinsics used include vsetvlmax_e8m1, vle8, vlse64 (strided load), vrgather_vv, shifts/and/or, vzext and vget. Only integer vector types are used.
- Bit widths 3-32, 40, 48 and 56 are vectorized. Widths 1, 2 and 64, and misaligned or buffer-boundary tails, fall back to scalar.
- A source comment states VLEN must be <=256 (from the code reading; not independently verified).
- No TODO/FIXME/stub markers in BpackingRvv.*.
- Tests: only the existing TestRleVectorDecoder.cc is reused, built when BUILD_ENABLE_RVV is on. No RISC-V-specific test file.

## 5. Build System, Cross-Compilation, and Toolchain

Required versions from the repo: CMake 3.25.0 or higher, C++17, Java 17+ and Maven 3.9.9+ unless BUILD_JAVA=OFF. No minimum GCC or Clang version is documented. Upstream says nothing about a minimum compiler for RVV; the functional requirement is that the compiler accepts `-march=rv64gcv` and ships `<riscv_vector.h>` with `__riscv_*` intrinsics.

RISC-V build logic:
- CMakeLists.txt lines 81-83: `BUILD_ENABLE_RVV` option, default OFF. Lines 140-143: forced OFF with warning "Only RISC-V platform support RVV" unless CMAKE_SYSTEM_PROCESSOR matches riscv64|riscv. A cross build must set CMAKE_SYSTEM_PROCESSOR=riscv64.
- cmake_modules/ConfigSimdLevel.cmake lines 107-145: sets `-march=rv64gcv`, compile-checks a `<riscv_vector.h>` snippet, defines `ORC_HAVE_RUNTIME_RVV`, sets ORC_SIMD_LEVEL=RVV. The flag is appended to global CMAKE_CXX_FLAGS, so the whole library is compiled with V. If the checks fail, RVV is silently dropped.
- c++/src/CMakeLists.txt lines 201-205 add BpackingRvv.cc; c++/test/CMakeLists.txt lines 22-24 add TestRleVectorDecoder.cc.
- ORC_USER_SIMD_LEVEL accepts RVV or NONE (per PR 2639 description and CpuInfoUtil.cc lines 517-545).

Commands (derived from the CMake code and the README AVX-512 recipe; not documented upstream and untested):
```
mkdir build && cd build
cmake .. -DBUILD_JAVA=OFF                        # scalar riscv64 build
cmake .. -DBUILD_JAVA=OFF -DBUILD_ENABLE_RVV=ON  # with RVV
make package && make test-out
```

Cross-compilation: upstream has no toolchain file, no cross documentation and no riscv64 Dockerfile at HEAD. Issue 2334 shows try_run() checks fail when cross-compiling and need HAS_PRE_1970_EXITCODE=0 and HAS_POST_2038_EXITCODE=0. ThirdpartyToolchain.cmake builds protobuf, snappy, zlib, zstd, lz4 and gtest as ExternalProjects; their cross-compilation behaviour (including a host protoc for protobuf) was not verified. System libraries can be used via SNAPPY_HOME, ZLIB_HOME, LZ4_HOME, PROTOBUF_HOME, ZSTD_HOME and GTEST_HOME. STOP_BUILD_ON_WARNING defaults ON; relaxing it for a new toolchain was not tested.

QEMU: PR 2644 ran riscv64 under QEMU user-mode on an x86 ubuntu-latest runner with `QEMU_CPU=rv64,v=on,vlen=128,vext_spec=v1.0`, building ORC only. This was reverted. The only QEMU use at HEAD is docker/setup-qemu-action in publish_image.yml, with platforms linux/amd64,linux/arm64.

Known build failure: issue 2334 (above). No other riscv64 build failure was found in upstream issues.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Scalar C++ library | Yes | Yes | Builds on Alpine (and Arch Linux RISC-V, see Section 8) |
| SIMD RLEv2 bit-unpacking | AVX-512 (opt-in) | None | RVV (opt-in) |
| Default build uses SIMD | No | No | No |
| Java library | Yes | Yes | No RISC-V-specific code; riscv64 behaviour not verified |
| CI | Yes | Yes | None |

Functional gaps: none found for the scalar C++ library; Alpine packages it for riscv64. Java-side riscv64 behaviour and the protobuf Java protoc riscv64 artifact were not verified.

Performance data (single source: [PR 2706](https://github.com/apache/orc/pull/2706) description, SG2044, GCC 14.2.1, standalone bench_rvv.cc not committed, figures not independently verified [NEEDS VERIFICATION]). Mvals/s scalar to RVV:

| Bits | Scalar | RVV | Speedup |
|---|---|---|---|
| 3 | 114.1 | 160.8 | 1.41 |
| 5 | 96.2 | 240.1 | 2.50 |
| 7 | 75.4 | 246.7 | 3.27 |
| 8 | 237.3 | 276.0 | 1.16 |
| 9 | 70.8 | 175.0 | 2.47 |
| 16 | 184.6 | 238.1 | 1.29 |
| 20 | 48.2 | 173.9 | 3.61 |
| 30 | 32.3 | 135.9 | 4.21 |
| 32 | 155.2 | 162.0 | 1.04 |
| 56 | 108.3 | 100.1 | 0.92 |

Other rows reported: bits 1 and 2 are 0.97 and 0.96 (scalar fallback, noise), 4 is 1.08, 6 is 3.07, 10 is 1.79, 12 is 1.82, 14 is 1.93, 17 is 3.14, 24 is 1.13, 26 is 3.27, 28 is 3.85, 40 is 1.05, 48 is 1.06, 64 is 1.00. Peak is 4.21x at 30 bits; byte-aligned widths gain 1.04-1.29x; 56 bits is 8% slower. Unit tests reportedly pass at ORC_USER_SIMD_LEVEL=RVV and NONE. Data not available: any end-to-end ORC read/write benchmark on RISC-V, any riscv64 vs arm64 comparison (RISE sites checked; no wider benchmark survey done).

Security hardening gaps: Data not available: not verified. NaN / floating-point semantics: the RVV kernel uses only integer vector types; no floating-point issues were found.

## 7. CI/CD Infrastructure

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Runners | ubuntu-latest, ubuntu-24.04, ubuntu-slim, macos-15, macos-26, windows-2025 | ubuntu-24.04-arm (meson job); arm64 docker image publish | None |
| Test execution | Yes | Yes | No |
| SIMD CI | AVX-512 job (`ORC_USER_SIMD_LEVEL=AVX512`, clang++, `-DBUILD_ENABLE_AVX512=ON`) | None | None. RVV code paths are not exercised by upstream CI |

At HEAD b168428 (2026-12-01), no workflow file, docker file or dev file contains riscv, risc-v or rv64. No .gitlab-ci.yml, Jenkinsfile or .cirrus.yml exists. Docker directories at HEAD: amazonlinux23, debian13, oraclelinux9, oraclelinux10, ubi10, ubuntu24, ubuntu26; none is riscv64.

History: PR 2644 added a riscv64 QEMU job (docker/riscv64-ubuntu26 image, Ubuntu 26.04) and was merged 2026-06-28. dongjoon-hyun reported the merge caused a CI outage (commit-builder timeout), noted the last commit's CI had not passed at merge, wrote "We need to find another way to deliver this", and reverted it ([PR 2644](https://github.com/apache/orc/pull/2644), [revert 60ff3cfe59](https://github.com/apache/orc/commit/60ff3cfe59)). Some sources name the directory riscv64-ubuntu24 and later riscv64-ubuntu26 (renamed in commit 8fba229); the final name was ubuntu26. No replacement proposal was found.

RISE: no RISE runner usage by ORC was found. Not verified: any RISE runner use in code. Hardware used by the contributor: Sophgo SG2044 (GCC 14.2.0 / 14.2.1) and a K1 board; neither is in CI. The PR author noted GitHub Actions has no native RISC-V runners ([PR 2639](https://github.com/apache/orc/pull/2639)).

## 8. Distribution and Release Status

| Channel | riscv64 status | Source |
|---|---|---|
| Upstream releases | Source tarballs only. GitHub asset filenames not verified (each release shows "Assets 2", normally source zip and tarball) [NEEDS VERIFICATION] | [downloads.apache.org/orc](https://downloads.apache.org/orc/) |
| Alpine Linux | Yes: apache-orc and apache-orc-dev for riscv64 in v3.20, v3.21, v3.23 and edge (v3.23 build 2025-10-09, maintainer Duncan Bellamy); edge is 2.3.1 | [v3.23 package](https://pkgs.alpinelinux.org/package/v3.23/community/riscv64/apache-orc), [edge dev package](https://pkgs.alpinelinux.org/package/edge/community/riscv64/apache-orc-dev) |
| Arch Linux RISC-V | Yes: apache-orc-2.3.1-4-riscv64.pkg.tar.zst (597715 bytes, 2026-09-07) in extra [NEEDS VERIFICATION, single source] | [archriscv extra repo](https://archriscv.felixc.at/repo/extra/) |
| Ubuntu 26.04 (resolute) | Not found. Launchpad shows 0 published sources for liborc-dev, liborc2, apache-orc, orc-tools and liborc-java; packages.ubuntu.com not verified. A differently named package is not ruled out. Ubuntu liborc-0.4 is the unrelated Oil Runtime Compiler | Launchpad API |
| Debian | No apache-orc source package (sources.debian.org search: exact null) | sources.debian.org |
| PyPI | No apache-orc project (HTTP 404). pyorc 0.12.0 is a separate third-party binding; no riscv64 wheel in its filenames | [pypi.org apache-orc](https://pypi.org/pypi/apache-orc/json) |
| RISE wheel builder | No apache-orc package (HTTP 404) | [RISE wheel builder](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/apache-orc/) |
| Maven Central (Java) | Data not available: riscv64 behaviour of the Java artifacts was not checked | n/a |

Other Repology entries (ALT, Artix, Conan Center, xrepo, EPEL, Fedora) were seen but their riscv64 builds were not checked. Debian/Fedora/openSUSE riscv64 package checks were not run beyond the above.

What a user must do today: install apache-orc from Alpine (or Arch Linux RISC-V), or build from source natively with the commands in Section 5. RVV is not enabled in distro builds unless confirmed otherwise; Data not available on whether Alpine or Arch build with BUILD_ENABLE_RVV.

## 9. Dependencies

Version data from ThirdpartyToolchain.cmake (C++) and java/pom.xml (Java). Ubuntu 26.04 (resolute) riscv64 presence comes from packages.ubuntu.com. "Not verified" means no evidence was found. No riscv64 test or CI evidence was found for any dependency.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community / notes |
|---|---|---|---|---|---|
| CMake | Build system, 3.25.0 or higher required | Not verified | Not verified | Not verified | Data not available: not researched |
| GCC | C++17 compiler; RVV needs `-march=rv64gcv` and `<riscv_vector.h>` | Used on SG2044 (14.2.0/14.2.1) per PRs | Not verified | Not verified | No minimum version documented upstream |
| zstd | Compression codec; C++ 1.5.7 vendored, Java zstd-jni 1.5.7-12 | Ubuntu resolute riscv64: libzstd-dev 1.5.7+dfsg-3 | Not verified | Distro only | facebook/zstd issues not verified. See project-reports/zstd.md |
| LZ4 | Compression codec; C++ 1.10.0 | Ubuntu resolute riscv64: liblz4-dev 1.10.0-8 | Not verified | Distro only | lz4/lz4 closed issue [1633](https://github.com/lz4/lz4/issues/1633) proposes RVV optimization (not a blocker). See project-reports/lz4.md |
| snappy | Compression codec; C++ 1.2.2 | Ubuntu resolute riscv64: libsnappy-dev 1.2.2-2 (matches pin) | Not verified | Distro only | google/snappy "riscv" search: 0. See project-reports/snappy.md |
| zlib | Deflate codec; 1.3.2 requested, pinned to a git commit | Ubuntu resolute riscv64: zlib1g-dev 1.3.1 (older than 1.3.2) | Not verified | Distro only | madler/zlib "riscv" search: 0. See project-reports/zlib.md |
| protobuf | Serialization of ORC metadata (core); C++ 3.21.12, Java protobuf-java 4.33.5 | Ubuntu resolute riscv64: libprotobuf-dev 3.21.12-15ubuntu1.1 (matches pin) | Not verified | Distro only | Closed issues 14549, 17798 (Maven protoc prebuilt for riscv64), 4425; resolutions not read. Java protoc riscv64 artifact not verified. No project report exists |
| googletest | C++ unit tests, 1.17.0 | Ubuntu resolute riscv64: libgtest-dev 1.17.0-1build1 (matches pin) | Not verified | Distro only | See project-reports/googletest.md |
| OpenJDK | Java runtime (optional, Java 17+) | Data not available: not researched | Not verified | Not verified | Java-side riscv64 behaviour not verified |
| Maven | Java build (optional, 3.9.9+) | Data not available: not researched | Not verified | Not verified | Not needed with BUILD_JAVA=OFF |
| zstd-jni | Java zstd binding (optional), 1.5.7-12 | Ubuntu libzstd-jni-java 1.5.2-5+ds-8 is arch "all"; bundled natives not verified | Not verified | Not verified | luben/zstd-jni "riscv" search: 1 closed issue (158), not riscv-specific. Ubuntu version older than ORC's |
| lz4-java | Java lz4 binding (optional), at.yawk.lz4:lz4-java 1.11.4 | Ubuntu liblz4-java 1.8.0-4build2 is arch "all" | Not verified | Not verified | yawkat/lz4-java open issue 114 mentions a RISC-V runner (inferred from the title only) [NEEDS VERIFICATION] |
| snappy-java | Java snappy binding (optional), 1.1.10.8 | Ubuntu libsnappy-java 1.1.10.8-1 is arch "all", matches version | Not verified | Not verified | xerial/snappy-java "riscv" search: 1 closed issue (626, ppc64le, not riscv) |

Additional dependencies found (not in the direct list): sparsehash-c11 2.11.1 (optional, header-only; Ubuntu has libsparsehash-dev 2.0.3-2build1 arch "all", a different upstream version); aircompressor 2.0.3 (pure Java, no Ubuntu package found; airlift/aircompressor "riscv" search: 0); Hadoop 3.5.0 (see project-reports/apache-hadoop.md; native libhadoop optional, not verified); tzdata (data only, fetched from cygwin.osuosl.org, not checked); orc-format 1.1.1 (build-time download).

Deep-dive: none of the native dependencies contains JIT or crypto relevant to ORC. zstd and lz4 have their own SIMD paths, but riscv64 behaviour of those paths was not researched. Summary: every native C++ dependency has an Ubuntu 26.04 riscv64 package; versions match ORC pins except zlib (1.3.1 vs 1.3.2). When building with the vendored ExternalProject path, the pinned upstream versions are used instead of Ubuntu's.

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [issue 2334](https://github.com/apache/orc/issues/2334) | Cross compilation fails on tests HAS_PRE_1970 and HAS_POST_2038 | Closed (completed) 2025-09-17 | Low | Workaround only (set both _EXITCODE variables to 0); no code change linked; generic to cross-compilation, riscv64 was the target in the report |
| [PR 2644](https://github.com/apache/orc/pull/2644) | ORC-2179 riscv64 CI | Merged then reverted | Medium (no CI) | CI outage; no replacement found |
| n/a | 56-bit RVV kernel slower than scalar | Not tracked | Low | 0.92x on SG2044 per PR 2706 [NEEDS VERIFICATION] |
| n/a | Widths 1, 2 and 64 not vectorized | Not tracked | Low | Fall back to scalar |

Searches for riscv, risc-v, riscv64, rvv, and "riscv64 performance/bug" and "riscv nan floating" in apache/orc issues found zero open issues. PR 2639 review found a real bug (ISA string check always true), fixed before merge.

Correctness bugs: none found open. Known limitation: RVV is C++ only and opt-in (BUILD_ENABLE_RVV, off by default).

## 12. Objections and Upstream Blockers

- Stated objection/blocker: dongjoon-hyun reverted the QEMU CI job after a CI outage and said another delivery method is needed ([PR 2644](https://github.com/apache/orc/pull/2644)). No replacement proposal was found.
- wgtmac asked how RISC-V would be maintained; the contributor committed to maintain it ([PR 2639](https://github.com/apache/orc/pull/2639)).
- Technical: no native RISC-V runner in GitHub Actions, per the PR author. RISE runners were announced by RISE ([RISE blog index](https://riseproject.dev/category/blog/)) but no ORC use was found.
- Organizational: all RISC-V work comes from a single Sanechips contributor (bus-factor risk).
- Acceptance probability: the three PRs were all accepted, so acceptance of further RISC-V C++ changes appears likely. A QEMU-based CI is unlikely to be accepted again as designed.

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** distro

Justification: apache/orc has no riscv64 CI. The only riscv64 job, added by [PR 2644](https://github.com/apache/orc/pull/2644), was reverted in [commit 60ff3cfe59](https://github.com/apache/orc/commit/60ff3cfe59), and no riscv64 job exists in .github/workflows at HEAD b168428 (2026-12-01). Upstream ships source tarballs only. Alpine (a distro) ships apache-orc for riscv64 ([v3.23](https://pkgs.alpinelinux.org/package/v3.23/community/riscv64/apache-orc)), but its riscv64 patch status was not checked, so the distribution floor gives orange (downstream-only) rather than yellow. The release provider is Alpine, not upstream, and no Ubuntu 26.04 package was found under the names tried. ORC is not an optimization-purpose project. RVV bit-unpacking for RLEv2 ([PR 2706](https://github.com/apache/orc/pull/2706)) and runtime detection ([PR 2639](https://github.com/apache/orc/pull/2639)) are merged, but both are off by default and untested by upstream CI. Confidence is medium.

Pending work that could change the grade:
- Active upstream RISC-V work by a single Sanechips contributor, who says the company will maintain it. Merged: PR 2639 (ORC-2178, 2026-06-28) and PR 2706 (ORC-2216, 2026-09-21).
- PR 2644 (ORC-2179, QEMU CI) was merged, then reverted; maintainer dongjoon-hyun said another delivery method is needed. No replacement proposal was found.
- A riscv64 CI job that builds and runs tests would raise the grade to yellow or blue.
- Verifying that Alpine's apache-orc has no riscv64 patches would raise the distro floor to yellow (clean-distro-build). Arch Linux RISC-V also ships apache-orc 2.3.1 (single source, [NEEDS VERIFICATION]).
- No RISE involvement was found. Java-side riscv64 behaviour and the protobuf Java protoc riscv64 artifact were not verified.

## 14. Investment Analysis

RISE check: no RISE blog post, RISE repository or RISE wheel-builder entry for Apache ORC was found (blog titles only; bodies not verified). No funded RISE work was found, so none of the items below is already covered by RISE. Effort figures are estimates by the author of this report and are not derived from upstream data.

### 14.1 Functional Enablement

The scalar C++ library already builds on Alpine and Arch Linux RISC-V. Remaining work: confirm Alpine patch status, add a documented native riscv64 build recipe, verify the Java library and protobuf Java protoc riscv64 artifact, and fix cross-compilation try_run defaults (issue 2334 workaround) in CMake.

### 14.2 Performance Optimization

RLEv2 bit-unpacking is the only vectorized path on any architecture, so the available performance headroom is limited to that kernel plus wider widths (1, 2, 64, 56). Candidate work: improve 56-bit and fallback widths, add benchmarks to the repo, evaluate other decoders. Upstream contributor has stated plans for follow-ups.

### 14.3 CI/CD Infrastructure

Highest-value item: a riscv64 job that builds and runs the C++ tests including RVV (BUILD_ENABLE_RVV=ON, ORC_USER_SIMD_LEVEL=RVV and NONE). QEMU was rejected as delivered; native hardware or RISE runners must be proposed to maintainers.

### 14.4 Ecosystem Enablement

Apache ORC has no significant dependent package ecosystem that must be enabled (no PyPI apache-orc project). Third-party bindings such as pyorc have no riscv64 wheels; this is outside the scope of the project itself.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Verify Alpine/Arch riscv64 builds are unpatched; document native build recipe | 1 | Downstream integrator | High |
| Functional | Verify Java library and protobuf Java protoc on riscv64 | 2 | Downstream integrator | Medium |
| Functional | Upstream CMake fix for cross-compile try_run defaults | 1 | Downstream integrator | Low |
| CI/CD | Propose native-hardware or RISE-runner riscv64 CI acceptable to maintainers; build plus tests with RVV on and off | 3 | Contributor with maintainers | Critical |
| Performance | Commit benchmark; improve 56-bit and unvectorized widths | 3 | Sanechips contributor or partner | Medium |
| Performance | Additional RVV kernels beyond RLEv2 | 6 | Partner | Low |

## 15. References

- [Apache ORC homepage](https://orc.apache.org/)
- [Apache ORC develop page](https://orc.apache.org/develop/)
- [apache/orc repository](https://github.com/apache/orc)
- [PR 2639: ORC-2178 RISC-V build system and CPU detection](https://github.com/apache/orc/pull/2639)
- [PR 2644: ORC-2179 RISC-V Docker image and GitHub Actions](https://github.com/apache/orc/pull/2644)
- [Commit 98aab65 adding the riscv64 CI job](https://github.com/apache/orc/commit/98aab65bf6d838bfdee8250ad469861a30a99ff1)
- [Revert commit 60ff3cfe59](https://github.com/apache/orc/commit/60ff3cfe59)
- [PR 2706: ORC-2216 RVV bit-unpacking for RLEv2](https://github.com/apache/orc/pull/2706)
- [Issue 2334: cross compilation fails on HAS_PRE_1970 and HAS_POST_2038](https://github.com/apache/orc/issues/2334)
- [Apache ORC release downloads](https://downloads.apache.org/orc/)
- [Alpine apache-orc riscv64 (v3.23)](https://pkgs.alpinelinux.org/package/v3.23/community/riscv64/apache-orc)
- [Alpine apache-orc-dev riscv64 (edge)](https://pkgs.alpinelinux.org/package/edge/community/riscv64/apache-orc-dev)
- [Arch Linux RISC-V extra repository](https://archriscv.felixc.at/repo/extra/)
- [PyPI apache-orc (404)](https://pypi.org/pypi/apache-orc/json)
- [RISE wheel builder apache-orc (404)](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/apache-orc/)
- [RISE project](https://riseproject.dev)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog category](https://riseproject.dev/category/blog/)
- [lz4 issue 1633: RVV optimization proposal](https://github.com/lz4/lz4/issues/1633)
- [apache/arrow PR 51340: RVV support](https://github.com/apache/arrow/pull/51340)
