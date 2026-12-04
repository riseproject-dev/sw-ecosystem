---
title: Apache Avro
parent: Project Reports
color: green
dependencies:
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: Maven
    relation: build-dependency
    criticality: critical
  - name: OpenJDK
    relation: runtime-dependency
    criticality: critical
  - name: zlib
    relation: runtime-dependency
    criticality: critical
  - name: snappy
    relation: runtime-dependency
    criticality: optional
  - name: zstd
    relation: runtime-dependency
    criticality: optional
  - name: xz
    relation: runtime-dependency
    criticality: optional
  - name: Boost
    relation: test-dependency
    criticality: optional
  - name: snappy-java
    relation: runtime-dependency
    criticality: optional
  - name: zstd-jni
    relation: runtime-dependency
    criticality: optional
  - name: python-zstandard
    relation: runtime-dependency
    criticality: optional
  - name: python-snappy
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="apache-avro" %}

# Apache Avro

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** green<br/>
**Scope:** RISC-V (riscv64/linux) support status for Apache Avro<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Apache Avro is a data serialization system with implementations for the JVM (Java, Kotlin, Scala), Python, C, C++, C#, PHP, Ruby, Rust, JavaScript and Perl ([Apache Avro](https://avro.apache.org/)). It is a top-level project of the Apache Software Foundation, licensed Apache-2.0 (LICENSE.txt and NOTICE.txt in [apache/avro](https://github.com/apache/avro)). The homepage names no operating systems or CPU architectures.

Governance: the site footer states it is an ASF project. The standard ASF PMC model is assumed but not stated on the homepage [NEEDS VERIFICATION]. The pages avro.apache.org/project/who/ and /project/team/ are not available. Data not available: PMC and committer affiliation [NEEDS VERIFICATION].

Maintainers: no MAINTAINERS, OWNERS or CODEOWNERS file exists in the repository. Commit authors since 2025-06-01 (excluding bots): Ismael Mejia 19, Ryan Skraba 16, Oscar Westra van Holthe - Kind 12, Gang Wu 9, Mattia Basone 7, Stephan Lachnit 5, Martin Grigorov 5 (+3 under a second name), Steven Aerts 3, Ashley Taylor 3, Aaron Barany 3. dependabot[bot] has 327 commits in that window. Employers were not established; no corporate sponsor is asserted. There is no evidence of a single dominant corporate maintainer.

Community stance on new ports: no tier policy, platform support document or SUPPORT.md was found, and no RISC-V discussion was found in the repository. Apache JIRA (issues.apache.org/jira/browse/AVRO) and mailing lists were not checked, so a RISC-V discussion there cannot be ruled out.

RISE: the ASF and Avro are not in the [RISE member list](https://riseproject.dev/members/).

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| n/a | No RISC-V commit exists. No commit message in the 4017-commit history mentions riscv or risc-v. | [apache/avro](https://github.com/apache/avro) |
| n/a | No riscv, riscv64 or risc-v issues in apache/avro (zero matches). No tracking issue. | [apache/avro issues](https://github.com/apache/avro/issues) |
| 2026-12-03 | Repository HEAD examined: be1fc9e531fda741bedb311fbb3efcfec735f6cd. Only "riscv" match is lang/py/uv.lock (third-party wheel URLs). | [uv.lock](https://github.com/apache/avro/blob/main/lang/py/uv.lock) |

Nine closed pull requests mention "riscv64" or "risc-v" (#3686, #3712, #3567, #2255, #2073, #3761, #3608, #3061, #2639). All are automated dependency bumps (setup-uv, Microsoft.NET.Test.Sdk, snappy-java, zstd-jni, grpc, xz, netty-bom). Not verified: the pull request bodies; the match is presumed to be riscv64 text in the bumped dependency's release notes. They are not RISC-V work in Avro [NEEDS VERIFICATION]. Example: [#2255](https://github.com/apache/avro/pull/2255).

Key contributors with RISC-V work: none. Fully upstream: not applicable, since no RISC-V-specific changes exist or appear to be needed.

## 3. Upstream Support Tier

No formal tier policy exists (no PLATFORMS.md or SUPPORT.md at the repository root; no recursive search of docs/ was run). Upstream CI covers x86_64 and aarch64 only. Release artifacts for Java and Python are platform-neutral; the C and C++ libraries are source-only.

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Upstream CI | ubuntu-latest | ubuntu-24.04-arm | none |
| Release-blocking | not stated | not stated | no |
| Official binaries | platform-neutral jars and py3-none-any wheel | same | same (platform-neutral) |
| Arch-specific code | x86 inline asm branch in refcount.h | none | none (generic fallback) |
| Distro packages | yes | yes | Ubuntu 26.04, Alpine |

## 4. Technical Architecture and RISC-V-Specific Subsystems

Avro has no JIT, SIMD, crypto or hand-written assembly. Findings from a shallow clone at be1fc9e531fda741bedb311fbb3efcfec735f6cd:

- A search for arch macros and SIMD headers (__x86_64__, __aarch64__, _M_X64, __arm__, __i386__, _mm_, immintrin, arm_neon, __riscv) matched one file: lang/c/src/avro/refcount.h line 155, `#elif defined(__GNUC__) && (defined(__i386__) || defined(__x86_64__))`, an inline-asm atomic refcount branch. Other architectures fall through to a generic path. The exact fallback was not read [NEEDS VERIFICATION].
- No *.S or *.asm files, no `#ifdef __riscv`, no RVV intrinsics (code search for vfloat32m1_t, rvv, simd, "avx2 OR neon": no relevant matches; the "rvv" hit in lang/js/package-lock.json is a base64 substring in an integrity hash).

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| C library (lang/c) | portable C plus x86 asm refcount | portable C | portable C (generic fallback) |
| C++ (lang/c++) | scalar | scalar | scalar |
| Java | pure JVM | pure JVM | pure JVM |
| Python | pure Python | pure Python | pure Python |
| C#, JS, Perl, PHP, Ruby | scalar | scalar | scalar |
| SIMD / vector | none | none | none |

Dedicated riscv64 code is absent and not needed. Native code reached through dependencies (snappy-java, zstd-jni, netty, xz) belongs to those projects.

## 5. Build System, Cross-Compilation, and Toolchain

No riscv64-specific build documentation, toolchain file, Dockerfile, CI job or QEMU usage exists. Only native builds are documented.

C++ (lang/c++): `cmake_minimum_required(VERSION 3.20)` (README says 3.5 and BUILD.md says 3.7.2; CMakeLists.txt enforces 3.20). C++20 is required (FATAL_ERROR below it; README text "C++17" is stale). GNU builds add `-Wall -Wextra -Wduplicated-cond -Wduplicated-branches -Wlogical-op -Wuseless-cast -Wconversion -pedantic -Werror`, so new compiler warnings on riscv64 can fail the build. No GCC or Clang minimum is stated. Dependencies: Boost >= 1.70 (only if AVRO_BUILD_TESTS or AVRO_USE_BOOST), zlib (required), Snappy and zstd (optional, auto-detected). Options: AVRO_BUILD_EXECUTABLES, AVRO_BUILD_TESTS, AVRO_BUILD_SHARED, AVRO_BUILD_STATIC (all ON), AVRO_USE_BOOST (OFF).

```
mkdir build
cd build
cmake -G "Unix Makefiles" ..
make
ctest
```

C (lang/c): `cmake_minimum_required(VERSION 3.5)`, ANSI C, requires Jansson >= 2.3; zlib, snappy and liblzma optional. Commands per lang/c/INSTALL: `cmake .. -DCMAKE_INSTALL_PREFIX=$PREFIX -DCMAKE_BUILD_TYPE=RelWithDebInfo`, `make`, `make test`, `make install`.

Docker: [share/docker/Dockerfile](https://github.com/apache/avro/blob/be1fc9e531fda741bedb311fbb3efcfec735f6cd/share/docker/Dockerfile) is the only Dockerfile. It is based on ubuntu:24.04 with `--platform=$BUILDPLATFORM`, but the only arch logic handles arm64 vs x86_64 for PyPy, and it uses deadsnakes and longsleep PPAs and nodesource, dotnet-install and rustup downloads. It is unlikely to work unmodified on riscv64 (inference, untested).

Cross-compilation is not documented. A generic CMake toolchain file with a riscv64 sysroot and qemu-user would be the expected path (inference, not verified).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

- Functional gaps: none identified for the pure-language implementations (Java, Python, C#, JS, Ruby, PHP), which inherit riscv64 from their runtimes. Optional codecs (snappy, zstd, xz) depend on native libraries; all are packaged for riscv64 in Ubuntu 26.04 (Section 9). Python zstandard has no riscv64 wheel on PyPI.
- Performance gaps: no benchmark data found. Data not available: Avro riscv64 vs arm64 performance. No SIMD exists on any architecture, so there is no delta from missing vector code in Avro itself.
- Security hardening gaps: Data not available: security hardening status beyond code inspection.
- NaN / floating-point semantics: no issues matching "riscv nan floating" were found.

## 7. CI/CD Infrastructure

No riscv64 CI exists. The 21 workflows in .github/workflows (asf-allowlist-check, codeql-*, deploy-docs, java-publish-snapshot, labeler, maven4, rat, spotless, test-docker, test-lang-c++, c, csharp, java, js, perl, php, py, ruby) contain no "riscv", "riscv64", "linux/riscv64" and no qemu or setup-qemu. All `runs-on` values are `ubuntu-latest` or `${{ matrix.os }}`; every matrix lists only `ubuntu-latest` and `ubuntu-24.04-arm`. No .gitlab-ci.yml, Jenkinsfile or .cirrus.yml at the root. C++ CI apt dependencies: `cppcheck libboost-all-dev libsnappy-dev zlib1g-dev libzstd-dev cmake`; build uses `cmake -G "Unix Makefiles" -D CMAKE_BUILD_TYPE=Release ..`.

RISE runners: no use found. See [RISE members](https://riseproject.dev/members/); Not verified: RISE blog posts, so a post about Avro cannot be ruled out. The [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/) does not list avro.

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Runner | ubuntu-latest | ubuntu-24.04-arm | none |
| Emulation | n/a | n/a | none |
| RISE runner | n/a | n/a | not used |

## 8. Distribution and Release Status

- Upstream: Java jars (Maven Central) and the pure-Python `py3-none-any` wheel [avro 1.12.2 on PyPI](https://pypi.org/pypi/avro/json) (uploaded 2026-08-17; 36 releases, none with "riscv" in a filename). Managed C#, pure JS, Ruby and PHP packages. C and C++ are source only. Not verified: GitHub release assets. PyPI `apache-avro` does not exist.
- Ubuntu 26.04 (resolute) riscv64 via Launchpad: python3-avro 1.12.1+dfsg-1, libavro-java 1.8.2-1build1. Discrepancy on the C library: `libavro-c-dev` and `libavro-cpp-dev` appear empty, while avro-bin 1.12.0-3build1 and libavro-dev 1.12.0-3build1 published for riscv64. Package names differ (libavro-dev vs libavro-c-dev), which likely explains it. Ubuntu ports also has avro-c riscv64 binaries ([pool](https://mirrors.mit.edu/ubuntu-ports/pool/universe/a/avro-c)). Not verified: packages.ubuntu.com listing.
- Alpine: avro, libavro, libavrocpp and avro-dev for riscv64 in v3.20 to v3.23 and edge (edge avro 1.12.1-r1) ([avro](https://pkgs.alpinelinux.org/package/edge/community/riscv64/avro), [libavro](https://pkgs.alpinelinux.org/package/edge/community/riscv64/libavro)). Package metadata only; no RISE link.
- Arch RISC-V: site up, Not verified: package availability.
- RISE wheel builder mirror: avro 1.3.3 to 1.12.2 are sdists and generic wheels only.

User path: Java and Python users install the standard jars and wheel. C and C++ users install the distro package (Ubuntu, Alpine) or build from source.

## 9. Dependencies

Package status is for Ubuntu 26.04 riscv64 (resolute), per Launchpad/packages.ubuntu.com. "Not checked" means no evidence was gathered.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| CMake | build-dependency, critical (C and C++ builds, >= 3.20 for C++) | Data not available: not searched | not checked | not checked | n/a |
| Maven | build-dependency, critical (Java build, 3.9.6+) | Data not available: not searched | not checked | not checked | n/a |
| OpenJDK | runtime-dependency, critical (Java 11/17/21 supported) | Data not available: not searched | not checked | not checked | n/a |
| zlib | deflate codec; required by C++, optional in C | packaged: zlib1g-dev 1.3.dfsg+really1.3.1-1ubuntu3 | not checked | Ubuntu package | no riscv64 issues found (search on madler/zlib: 0) |
| snappy | snappy codec; optional | packaged: libsnappy-dev 1.2.2-2 | not checked | Ubuntu package | none found (google/snappy: 0) |
| zstd | zstd codec; optional in C++ | packaged: libzstd-dev 1.5.7+dfsg-3 | not checked | Ubuntu package | Not verified: riscv64 issues [NEEDS VERIFICATION] |
| xz | xz/liblzma codec (C), org.tukaani:xz (Java) | packaged: liblzma-dev 5.8.3-1, libxz-java 1.11+repack-1 | not checked | Ubuntu package | [xz #146](https://github.com/tukaani-project/xz/issues/146) closed 2024-10-08, unaligned access flag for RISC-V; not a blocker |
| Boost | C++ tests / AVRO_USE_BOOST, >= 1.70 | packaged: libboost-dev 1.90.0.1ubuntu3 | not checked | Ubuntu package | none found (boostorg/boost: 0) |
| snappy-java | Java snappy codec, bundles native code | packaged: libsnappy-jni 1.1.10.8-1 | not checked | upstream Maven artifact riscv64 native status not checked | #626 is ppc64le, unrelated |
| zstd-jni | Java zstd codec, bundles native code | packaged: libzstd-jni1 1.5.2-5+ds-8 | not checked | upstream jar riscv64 native status not checked | [#284](https://github.com/luben/zstd-jni/issues/284) "Please help to add CI support for riscv64", closed 2023-10-24 |
| python-zstandard | Python zstd extra | packaged: python3-zstandard 0.25.0-1build1 | not checked | PyPI 0.25.0 has no riscv64 wheels | open [#288](https://github.com/indygreg/python-zstandard/issues/288) (2026-03-11) and [#334](https://github.com/indygreg/python-zstandard/issues/334) (2026-08-13) |
| python-snappy | Python snappy extra | packaged: python3-snappy 0.5.3-1.3build1 | not checked | PyPI 0.7.3 has py3-none-any wheel plus sdist | none found (intake/python-snappy: 0) |

Additional dependencies found: commons-compress, jackson, slf4j (pure Java; libcommons-compress-java 1.27.1-2 and libjackson2-core-java 2.14.1-1build1 in Ubuntu riscv64), Jansson (C library, required by lang/c; riscv64 status not checked), snappy and zstd-ruby gems (Ruby test group; no Ubuntu riscv64 package found, rubygems not checked), Newtonsoft.Json (C#, managed; no Ubuntu riscv64 page found), underscore (JS, pure). grpc-netty is used in the Java build; its native status was not checked.

Deep-dive: the only dependencies with native or numerics-adjacent code are the compression codecs. No JIT, SIMD library, crypto library or allocator dependency was found. All native codec libraries are available in Ubuntu 26.04 riscv64. The only open riscv64 issues found are python-zstandard #288 and #334, which concern optional extras.

## 10. Ecosystem Status

Omitted: Avro is a serialization library without a dependent package ecosystem that must itself be enabled for riscv64.

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| none | No riscv64 issues in apache/avro (issues, PRs, commits, code) | n/a | n/a | Searches: riscv, riscv64, risc-v, rv64 |
| python-zstandard #288 | Add riscv64 wheel to PyPI releases | open | Low | Optional Avro extra only |
| python-zstandard #334 | Add RISE runner capability: riscv64 | open | Low | Optional Avro extra only |

No correctness bugs are known. JIRA was not checked, so JIRA-only reports cannot be ruled out. Data not available: riscv64 benchmarks.

## 12. Objections and Upstream Blockers

No stated objections, technical blockers or organizational blockers were found, because no RISC-V proposal exists upstream. Technical risk is limited to the C++ `-Werror` flag set with an unspecified compiler minimum. Acceptance probability for a CI addition: Data not available; no maintainer statement on new ports was found.

## 13. Readiness Assessment

- **Color:** green
- **Release provider:** upstream

Justification: upstream publishes only platform-neutral artifacts, namely the Java jars on Maven Central and the pure-Python `py3-none-any` wheel [avro 1.12.2 on PyPI](https://pypi.org/pypi/avro/json), plus managed C#, pure JS, Ruby and PHP packages. The C and C++ implementations are shipped as source only, and the repo has no arch-specific code beyond one x86 inline-asm branch in lang/c/src/avro/refcount.h with a generic fallback ([apache/avro](https://github.com/apache/avro)). It inherits riscv64 from its runtimes and is not penalized for lacking riscv64 CI (upstream CI is x86_64 and aarch64 only). Ubuntu 26.04 riscv64 packages python3-avro 1.12.1 and libavro-java; Alpine builds the C/C++ libraries for riscv64 (checked 2026-12-04).

Pending work: none needed for the grade. Caveat: the C/C++ libraries are native code built from source by distros with no upstream riscv64 CI or statement; graded alone they would likely be yellow. No open riscv64 issues or PRs in apache/avro and no RISE involvement found. python-zstandard #288 and #334 are open but do not affect Avro's core. Findings come from a shallow clone of the repository.

## 14. Investment Analysis

RISE check: no RISE funded work, repository, blog post or runner usage for Apache Avro was found. fastavro (a different project) has a build workflow in riseproject-dev/python-wheels. Nothing below is covered by RISE.

### 14.1 Functional Enablement

No functional enablement is required for Java, Python and the other managed implementations. For C and C++, validate a clean riscv64 build with the C++20 `-Werror` flags and run ctest on riscv64 hardware (about 1 person-week).

### 14.2 Performance Optimization

No SIMD exists on any architecture, so no vector port is needed. A baseline benchmark of the Java and C++ codecs on riscv64 hardware would fill the data gap (about 2 person-weeks).

### 14.3 CI/CD Infrastructure

Add a riscv64 job to test-lang-c.yml and test-lang-c++.yml, and optionally Java and Python, using a RISE runner or QEMU (about 2 person-weeks including upstream review).

### 14.4 Ecosystem Enablement

Support open python-zstandard riscv64 wheel work (#288, #334) and verify snappy-java and zstd-jni upstream jars bundle riscv64 natives (about 1-2 person-weeks). Neither is required for Avro core.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Verify C and C++ build and ctest on riscv64 | 1 | Chip company engineer | Medium |
| CI/CD | Add riscv64 CI job upstream | 2 | Chip company engineer with Avro maintainers | Medium |
| Performance | Baseline codec benchmarks on riscv64 | 2 | Chip company engineer | Low |
| Ecosystem | python-zstandard riscv64 wheels; check snappy-java and zstd-jni upstream natives | 1-2 | RISE / community | Low |

Effort figures are estimates, not sourced.

## 15. References

- [Apache Avro homepage](https://avro.apache.org/)
- [apache/avro repository](https://github.com/apache/avro)
- [lang/py/uv.lock](https://github.com/apache/avro/blob/main/lang/py/uv.lock)
- [share/docker/Dockerfile](https://github.com/apache/avro/blob/be1fc9e531fda741bedb311fbb3efcfec735f6cd/share/docker/Dockerfile)
- [avro on PyPI](https://pypi.org/pypi/avro/json)
- [Alpine edge riscv64 avro](https://pkgs.alpinelinux.org/package/edge/community/riscv64/avro)
- [Alpine edge riscv64 libavro](https://pkgs.alpinelinux.org/package/edge/community/riscv64/libavro)
- [Ubuntu ports avro-c pool](https://mirrors.mit.edu/ubuntu-ports/pool/universe/a/avro-c)
- [RISE members](https://riseproject.dev/members/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [xz issue 146](https://github.com/tukaani-project/xz/issues/146)
- [zstd-jni issue 284](https://github.com/luben/zstd-jni/issues/284)
- [python-zstandard issue 288](https://github.com/indygreg/python-zstandard/issues/288)
- [python-zstandard issue 334](https://github.com/indygreg/python-zstandard/issues/334)
- Dependency-bump PRs (not RISC-V work): [#3686](https://github.com/apache/avro/pull/3686), [#3712](https://github.com/apache/avro/pull/3712), [#3567](https://github.com/apache/avro/pull/3567), [#2255](https://github.com/apache/avro/pull/2255), [#2073](https://github.com/apache/avro/pull/2073), [#3761](https://github.com/apache/avro/pull/3761), [#3608](https://github.com/apache/avro/pull/3608), [#3061](https://github.com/apache/avro/pull/3061), [#2639](https://github.com/apache/avro/pull/2639)
