---
title: forstjni
parent: Project Reports
color: orange
dependencies:
  - name: OpenJDK
    relation: runtime-dependency
    criticality: critical
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: GNU make
    relation: build-dependency
    criticality: critical
  - name: CMake
    relation: build-dependency
    criticality: optional
  - name: snappy
    relation: runtime-dependency
    criticality: optional
  - name: LZ4
    relation: runtime-dependency
    criticality: optional
  - name: zstd
    relation: runtime-dependency
    criticality: optional
  - name: zlib
    relation: runtime-dependency
    criticality: optional
  - name: bzip2
    relation: runtime-dependency
    criticality: optional
  - name: jemalloc
    relation: runtime-dependency
    criticality: optional
  - name: liburing
    relation: runtime-dependency
    criticality: optional
  - name: gflags
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="forstjni" %}

# forstjni

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange<br/>
**Scope:** RISC-V (riscv64/linux) support status for forstjni<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

forstjni is the JNI layer (java/forstjni plus Java classes in org.forstdb) of [ForSt](https://github.com/ververica/ForSt), "A Persistent Key-Value Store designed for Streaming processing". ForSt is a fork of RocksDB used as a state backend for Apache Flink (Ververica fork). The native library is C++17 (GCC >= 7, Clang >= 5 per INSTALL.md and CMakeLists.txt line 30). It is published to Maven Central as com.ververica:forstjni (latest 0.1.8, 9 versions) as a fat jar of native libraries.

Governance: no foundation. The repository is owned by the corporate org "ververica". License is Apache-2.0 for new ForSt files; upstream RocksDB files keep their original license claims (README/CONTRIBUTING), and LICENSE.leveldb is present. There is no MAINTAINERS, OWNERS, CODEOWNERS, PLATFORMS.md or SUPPORT.md. CONTRIBUTING.md asks contributors to fork and send PRs, to discuss patches first via Issues or Discussions, and says "a ForSt team member will merge it" after approval and passing CI.

Committers since 2024-01-01 (inferred from git history, no formal maintainer list): Zakelly (23 commits), Hangxiang Yu (13), Yanfei Lei / fredia (13), Jinzhong Li (6 plus 2 under an alibaba-inc.com address), Yun Tang (5), Yuan Mei (4), and a bytedance.com address (5). Employers other than those two domains are not stated in the repo [NEEDS VERIFICATION]. Inherited upstream history is dominated by Meta/Facebook engineers.

RISE: [riseproject.dev/members](https://riseproject.dev/members/) does not list Ververica or ForSt. Alibaba Damo is a Premier member, but that is not ForSt or Ververica membership.

Community stance on new ports: no stated policy. Data not available: the ForSt issue and PR tracker was not reviewed, so stance from the tracker is unverified [NEEDS VERIFICATION].

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2021-04-22 | Commit 47b424f "Add check to cmake to see if we need to link against -latomic (#8183)" (upstream RocksDB) | [47b424f](https://github.com/ververica/ForSt/commit/47b424f4bd51078591e674ff936de5a270530ce2) |
| 2022-03-01 | Commit 7d7e88c "Improve build detect for RISCV (#9366)", tested on SiFive Unmatched, notes remaining __atomic_* link errors (Adam Retter, upstream) | [7d7e88c](https://github.com/ververica/ForSt/commit/7d7e88c7d1b676274f6e77daff88e4b696ff7e06) |
| 2022-05-17 | Commit 8b1df10 "fix: build on risc-v (#9215)", RISC-V cycleclock patch for bundled benchmark code, tested on Arch riscv64gc under qemu | [8b1df10](https://github.com/ververica/ForSt/commit/8b1df101da2752ea966b3b75cbc8c98e347ac304) |
| 2023-12-14 | Commit 5502f06 "Add support for linux-riscv64 (#12139)" (Ludovic Henry, upstream), adds `make rocksdbjavastaticdockerriscv64`, based on evolvedbinary/docker-rocksjava PR #2, fixes upstream issues #10500 and #11994 | [5502f06](https://github.com/ververica/ForSt/commit/5502f0672908ce2c5891a3290bdfb57182435adb) |
| 2024-09-27 | ForSt renames the JNI library name line in the Makefile (fredia) | Local git history of a shallow clone [NEEDS VERIFICATION] |
| 2024-10-23 | Tag v0.1.2-beta, the earliest ForSt tag; first ForSt tag containing all four commits | `git ls-remote --tags`, [ForSt repository](https://github.com/ververica/ForSt) |
| 2025-03-09 | Native libraries in Maven Central forstjni-0.1.8.jar dated; none for riscv64 | Maven Central jar listing |
| 2026-01-13 | Repo HEAD 783f0fc | Local clone |

The four commits are all confirmed in ForSt history.

Upstream status: all riscv64 work is inherited from facebook/rocksdb through the fork base. The upstream PR merge status (merged_at) is not verified; it is inferred from the commits' presence in history [NEEDS VERIFICATION]. No ForSt-authored riscv64 commit, issue or PR was found. Not verified: whether ForSt issues and PRs mentioning riscv, riscv64 or risc-v exist [NEEDS VERIFICATION].

## 3. Upstream Support Tier

No formal tier policy exists (no PLATFORMS.md, SUPPORT.md or tier document). Evidence:

- CI: no riscv64 job (see Section 7).
- Official binaries: FORST-RELEASE.md lists linux32, linux64, aarch64, ppc64le (glibc and musl), macOS and Windows x64. No riscv64.
- Maven Central com.ververica:forstjni 0.1.8 contains no riscv64 library.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI in repo | Yes (ubuntu-latest GitHub Actions, CircleCI) | macOS m1 CircleCI executor; Linux aarch64 CI not found | None |
| Release binary in fat jar | libforstjni-linux64 (+musl), linux32 | libforstjni-linux-aarch64 (+musl), osx-arm64 | None |
| Source build support | Yes | Yes | Yes (inherited plumbing) |
| Documented | Yes | Yes (QEMU build note) | No |

## 4. Technical Architecture and RISC-V-Specific Subsystems

There is no riscv-specific architecture code in forstjni itself: no arch/riscv directory, no RISC-V .S assembly, no JIT backend, no RVV code, no riscv_vector.h include, no vfloat32m1_t. Only 4 files contain riscv references (identical results from code search and a local grep of the clone at 783f0fc).

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CRC32C (util/crc32c.cc) | Full (SSE4.2, PCLMUL) | Full (util/crc32c_arm64.cc, CRC and PMULL) | Scalar fallback; no Zbc/V use (based on absence of any riscv guard; crc32c.cc not read line by line) |
| Hashing (xxhash, xxph3, murmurhash) | Intrinsics | NEON | Scalar |
| Bloom filter (bloom_impl.h) | AVX2/SSE | Scalar | Scalar |
| Bit math (util/math.h) | x86 guards | arm64 guards | Generic builtins |
| Timestamp (toku_time.h) | rdtsc | arm64 counter | `rdcycle` inline asm, RV32 and RV64 (lines 140-156); Zicntr only |
| Build detection | Yes | Yes | Partial (see Section 5) |
| Java loader (Environment.java) | Yes | Yes | `isRiscv64()` (line 39-40), library name `forstjni-linux-riscv64<libc>` (line 187); no musl-specific case |
| PowerPC CRC asm | n/a | n/a | util/crc32c_ppc_asm.S is the only .S file |

Architecture guard counts across the repo: x86 15 files, arm64 7 files plus a dedicated crc32c_arm64.cc, ppc64 dedicated files, riscv64 4 files (none a dedicated optimization file). Zba, Zbb, RVV, Zbc and Zvbc: none used. The riscv64 runtime path is generic scalar C++.

Caveat: `rdcycle` can trap where the kernel restricts user-mode counter access. This was a recollection, not a checked fact [NEEDS VERIFICATION].

## 5. Build System, Cross-Compilation, and Toolchain

Build files: CMakeLists.txt, Makefile, build_tools/build_detect_platform, java/Makefile. There is no riscv64 Dockerfile, no cmake toolchain file, no BUILDING.md or cross-compilation doc. Docs present: INSTALL.md, FORST-RELEASE.md, README.md, LANGUAGE-BINDINGS.md, java/crossbuild/*.

Commands derived from the repo (not from riscv64 documentation):

- Native Make: `PORTABLE=1 make static_lib` or `PORTABLE=1 make shared_lib`.
- JNI: `PORTABLE=1 make -j2 rocksdbjavastatic` (run inside java/crossbuild/docker-build-linux-centos.sh).
- Docker: `make jclean clean rocksdbjavastaticdockerriscv64` (Makefile lines 2412-2414). On an x86 host this needs binfmt/QEMU; no QEMU command for riscv64 exists in the repo.
- CMake: `cmake -S . -B build -DCMAKE_BUILD_TYPE=Release -DPORTABLE=1 -DWITH_JNI=ON`, optionally with `-DWITH_TESTS=OFF -DWITH_TOOLS=OFF -DWITH_BENCHMARK_TOOLS=OFF -DWITH_CORE_TOOLS=OFF -DWITH_GFLAGS=OFF -DFAIL_ON_WARNINGS=OFF`. Cross builds require a user-supplied CMAKE_TOOLCHAIN_FILE.
- Outputs: java/target/libforstjni-linux-riscv64*.so and forstjni-*-linux*.jar.

None of these has been verified on riscv64.

Toolchain minimum: GCC >= 7 or Clang >= 5 for C++17. No riscv64-specific compiler minimum is stated. CMake appends `atomic` to THIRDPARTY_LIBS when std::atomic<uint64_t> is not built in (CMakeLists.txt lines 296-311); libatomic may be needed on riscv64.

Known build defects (inherited from upstream):

- build_tools/build_detect_platform lines 649-652: the riscv64 branch assigns `RISC_ISA` from /proc/cpuinfo but tests `${RISCV_ISA}`. The test is always false, so `-march=` is never added for non-PORTABLE Make builds. PORTABLE=1 uses `-march=rv64gc` (lines 664-665). On a cross build the branch would read the host ISA.
- CMakeLists.txt has no riscv branch. With default PORTABLE=0 it appends `-march=native` (line 278); acceptance by the riscv64 compiler was not tested. The Make and CMake paths therefore differ.
- The docker image `evolvedbinary/rocksjava:ubuntu20_riscv64-be` is third-party and its Dockerfile is not in the repo. The "-be" suffix may denote big-endian, which would not match little-endian riscv64 [NEEDS VERIFICATION; Docker Hub not checked]. The container name `rocksdb_linux_riscv64-be` appears copied from another target.
- java/crossbuild has no riscv64 handling (no riscv64 references).
- The 7d7e88c commit message notes remaining __atomic_* link errors on SiFive Unmatched.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Core engine (generic C++) | Yes | Yes | Builds in principle; unvalidated |
| JNI library name resolution | Yes | Yes | Yes |
| Prebuilt JNI binary | Yes | Yes | No |
| Hardware CRC32C | Yes | Yes | No (scalar) |
| SIMD hashing and bloom | Yes | Partial | No (scalar) |
| io_uring (liburing, default ON in CMake) | Yes | Yes | Library packaged in Ubuntu 26.04 riscv64; ForSt use on riscv64 untested |

Functional gap: on riscv64 the Maven jar has no native library, so the JNI loader has nothing to load and users must build from source. Performance gap: no benchmark data exists. Data not available: RISC-V benchmark results for ForSt [NEEDS VERIFICATION]. java/GetPutBenchmarks.md is an inherited upstream x86/Mac write-up with no RISC-V numbers. Delta from missing SIMD is therefore unquantified.

Security hardening gaps: data not available; no riscv64 hardening review was found. NaN and floating-point semantics: no issues found (not verified) [NEEDS VERIFICATION].

## 7. CI/CD Infrastructure

No riscv64 CI. Files read from a local clone at 783f0fc (2026-01-13):

- [.github/workflows](https://github.com/ververica/ForSt/tree/main/.github/workflows): pr-jobs.yml (trigger `on: [push, pull_request]`, 5 jobs on ubuntu-latest, 3 on macos-13) and sanity_check.yml (one ubuntu-latest job). No schedule or workflow_dispatch triggers. Case-insensitive grep for riscv, risc-v and qemu in .github and across all yml/yaml files: zero hits.
- .circleci/config.yml (33,682 bytes): x86 docker executors (zjay437/rocksdb:0.6, evolvedbinary/rocksjava:centos6_x64-be), a machine executor (ubuntu-2004:202111-02), macOS m1, and a facebook/rocksdb-benchmark-sys1 resource class. Zero riscv hits.
- No .gitlab-ci.yml, Jenkinsfile, .cirrus.yml, .travis.yml, appveyor or azure config at root.

Not checked: CI systems outside the repo and any publishing pipeline in another repository.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| GitHub Actions | ubuntu-latest | macos-13 is x86_64; no arm64 job found | None |
| CircleCI | Yes | macOS m1 | None |
| QEMU | n/a | Mentioned in FORST-RELEASE.md as a possible build route | None |
| RISE runners | n/a | n/a | None found |
| Real hardware | n/a | n/a | None |

## 8. Distribution and Release Status

| Channel | riscv64 status | Evidence |
|---|---|---|
| Maven Central com.ververica:forstjni 0.1.8 | Not available. Jar (52.6 MB) holds 11 native libraries: linux-aarch64 (+musl), linux-ppc64le (+musl), linux32 (+musl), linux64 (+musl), osx-arm64, osx-x86_64, win64. no riscv entry in the jar listing | Maven Central listing; only 0.1.8 inspected, earlier versions unverified |
| FORST-RELEASE.md | No riscv64 listed | [FORST-RELEASE.md](https://github.com/ververica/ForSt/blob/main/FORST-RELEASE.md) |
| PyPI | No project named forstjni (HTTP 404 on [pypi.org/pypi/forstjni/json](https://pypi.org/pypi/forstjni/json)) | [pypi.org](https://pypi.org/pypi/forstjni/json) |
| RISE GitLab wheel index | 404 | [index](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/forstjni/) |
| Ubuntu 26.04 (resolute) | No binary package named forstjni found by name search; result not confirmed by a second check. python3-forstjni and libforstjni not queried | [packages.ubuntu.com](https://packages.ubuntu.com/search?keywords=forstjni&suite=resolute&searchon=names&section=all) [NEEDS VERIFICATION] |
| Arch Linux RISC-V | Not listed, low confidence, not verified [NEEDS VERIFICATION] | archriscv.felixc.at |
| GitHub releases | Data not available: release listing not verified. Tags via git: v0.1.2-beta (b1015fe), v0.1.4-beta (ec001da) | `git ls-remote --tags` |

What a user must do: build from source with the Docker target or natively with PORTABLE=1 (Section 5), provide a riscv64 JDK, and load the resulting libforstjni-linux-riscv64.so. This is unvalidated.

## 9. Dependencies

riscv64 build and test status is "not verified" for every row: ForSt has no riscv64 CI and no riscv64 release. "Ubuntu 26.04" below is a packages.ubuntu.com check of the riscv64 resolute archive; package presence is not proof of build or test success on riscv64.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| OpenJDK | runtime-dependency, critical | Not verified | Not verified | Data not available | Data not available |
| GCC | build-dependency, critical | Not verified | Not verified | Data not available; C++17 needs GCC >= 7 | Data not available |
| GNU make | build-dependency, critical | Not verified | Not verified | Data not available | Data not available |
| CMake | build-dependency, optional | Not verified | Not verified | Data not available; find_package(uring) used when WITH_LIBURING=ON | Data not available |
| snappy | runtime-dependency, optional (WITH_SNAPPY default OFF) | Not verified | Not verified | libsnappy1v5 1.2.2-2 in Ubuntu 26.04 riscv64 | `riscv64 is:issue repo:google/snappy`: 0 issues |
| LZ4 | runtime-dependency, optional (default OFF) | Not verified | Not verified | liblz4-1 1.10.0-8 in Ubuntu 26.04 riscv64 | `riscv64` issues on lz4/lz4: 2 (not read) |
| zstd | runtime-dependency, optional (default OFF) | Not verified | Not verified | libzstd1 1.5.7+dfsg-3 in Ubuntu 26.04 riscv64 | Data not available: facebook/zstd riscv64 issues not checked |
| zlib | runtime-dependency, optional (default OFF) | Not verified | Not verified | zlib1g 1.3.dfsg+really1.3.1-1ubuntu3 in Ubuntu 26.04 riscv64 | Not searched |
| bzip2 | runtime-dependency, optional (WITH_BZ2 default OFF) | Not verified | Not verified | libbz2-1.0 1.0.8-6build2 in Ubuntu 26.04 riscv64 | Not searched |
| jemalloc | runtime-dependency, optional (default OFF) | Not verified | Not verified | libjemalloc2 5.3.0-4 in Ubuntu 26.04 riscv64 | `riscv64` issues on jemalloc/jemalloc: 3 (not read) |
| liburing | runtime-dependency, optional (WITH_LIBURING default ON) | Not verified | Not verified | liburing2 2.14-1 in Ubuntu 26.04 riscv64 | `riscv64` issues on axboe/liburing: 0 |
| gflags | runtime-dependency, optional (WITH_GFLAGS default ON on non-Windows) | Not verified | Not verified | libgflags2.2 2.2.2-3 in Ubuntu 26.04 riscv64 | Not searched |

Additional dependencies found:

- RocksDB (upstream fork base): riscv64 plumbing is inherited via the four commits in Section 2. facebook/rocksdb issue and PR bodies (#12139, #10500, #11994) were not verified [NEEDS VERIFICATION].
- NUMA, TBB, folly: optional, default OFF, not checked.
- java/pom.xml.template lists only test and spotbugs dependencies.

Dependencies with JIT, SIMD or numerics: none found in the build manifests. No JIT dependency was identified. The third-party image evolvedbinary/rocksjava:ubuntu20_riscv64-be is a build-time dependency of the Docker target (Section 5).

## 11. Known Bugs and Active Issues

No ForSt riscv64 issue or PR was verified. Data not available: the ForSt tracker was not reviewed [NEEDS VERIFICATION]. Defects found by reading source:

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| None (source finding) | build_detect_platform tests `RISCV_ISA` but assigns `RISC_ISA`, so native -march branch is dead | Present at 783f0fc, inherited from upstream | Low to medium | PORTABLE=1 builds are unaffected (-march=rv64gc). Non-portable builds get no ISA flags |
| None (source finding) | Docker image name `ubuntu20_riscv64-be` is third-party and has a "-be" suffix | Present | Medium | Image provenance and endianness unverified |
| None (source finding) | `rdcycle` timer may trap under restricted counter access | Unverified | Unknown | Based on a recollection, not checked [NEEDS VERIFICATION] |
| None (source finding) | CMake path has no riscv branch; `-march=native` default | Present | Low | Not tested |

Correctness bugs: none verified. The upstream issues #10500 and #11994 (facebook/rocksdb) were not read.

## 12. Objections and Upstream Blockers

- Stated objections: none found. No ForSt issue or PR mentions riscv, but the tracker was not reviewed directly [NEEDS VERIFICATION].
- Technical blockers: no riscv64 native library is published; no riscv64 CI; the third-party docker image and the dead -march branch (Section 5).
- Organizational blockers: no riscv64 maintainer or tier policy; ForSt is a corporate project aimed at Flink, with no RISE membership.
- Acceptance probability: Data not available. CONTRIBUTING.md only asks to discuss patches first via Issues or Discussions.

## 13. Readiness Assessment

- **Color:** orange (no-upstream-ci: not a defined skill sub-type; no upstream riscv64 CI, no riscv64 artifact and no distro package, but build plumbing inherited from RocksDB exists)
- **Release provider:** none
- Optimization-purpose project: no.

Justification: forstjni ships compiled JNI code, so the Step 0 shortcut does not apply. The CI files at [.github/workflows](https://github.com/ververica/ForSt/tree/main/.github/workflows) (pr-jobs.yml, sanity_check.yml) and .circleci/config.yml have no riscv64 or QEMU job, and the Maven Central jar com.ververica:forstjni 0.1.8 contains 11 native libraries and none for riscv64. There is also no PyPI, RISE wheel or distro package. Inherited RocksDB riscv64 support (commits such as [5502f06](https://github.com/ververica/ForSt/commit/5502f0672908ce2c5891a3290bdfb57182435adb), the `rocksdbjavastaticdockerriscv64` Makefile target, `Environment.isRiscv64()`) makes it buildable in principle, and no evidence of breakage was found, so the grade is orange and not red or grey. The riscv64 path runs generic scalar C++. Confidence is medium. Evidence was gathered on 2026-12-04 at repo HEAD 783f0fc (2026-01-13), with no stored report. Not verified: GitHub issues, PRs and release listings, and the absence of a distro package [NEEDS VERIFICATION].

Pending work that could change the grade: no open ForSt riscv64 PRs or issues were verified. RISE has no involvement (no blog post, repo, runner usage or funded work found; Ververica and ForSt are not RISE members). A riscv64 CI job with tests would move the grade toward yellow or blue; a riscv64 .so in the published fat jar would help toward green. Upstream-inherited defects that could matter: the RISC_ISA/RISCV_ISA typo and the third-party "-be" docker image.

## 14. Investment Analysis

RISE check first: no RISE blog post, riscv-project repo, wheel-builder entry (75 packages listed, forstjni absent), runner usage or funded work mentions forstjni. Searching org:riseproject-dev found only references in this ecosystem-tracking repo. No existing RISE work needs to be netted out. Effort figures below are estimates by the author, not derived from source data [NEEDS VERIFICATION].

### 14.1 Functional Enablement

Build the JNI library natively on a riscv64 board or via QEMU, with PORTABLE=1. Fix the RISC_ISA/RISCV_ISA typo. Replace or document the third-party docker image with a reproducible riscv64 build. Run the Java test suite and the C++ tests. Confirm libatomic linkage and the -march=native behavior in CMake.

### 14.2 Performance Optimization

Optional and secondary. CRC32C, hashing and bloom filter run scalar; RVV, Zbc or Zbb paths do not exist. No benchmark baseline exists, so first measure riscv64 against arm64 before sizing optimization.

### 14.3 CI/CD Infrastructure

Add a riscv64 job (native runner or QEMU) to pr-jobs.yml, covering build and tests. Upstream would need to accept it; ForSt has no stated policy.

### 14.4 Ecosystem Enablement

Publish a classifier or additional libforstjni-linux-riscv64.so inside the Maven fat jar, which requires changes to the ForSt release process in FORST-RELEASE.md. Downstream Flink usage on riscv64 is Data not available.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Native build and test of forstjni on riscv64, fix -march typo | 2-3 | RISC-V enablement engineer plus ForSt maintainers | Critical |
| Functional | Reproducible riscv64 docker or cross-build recipe replacing third-party image | 1-2 | RISC-V enablement engineer | High |
| CI/CD | riscv64 CI job with tests | 1-2 | ForSt maintainers with RISC-V engineer | High |
| Distribution | Ship riscv64 .so in Maven fat jar | 1-2 | ForSt release owners | High |
| Performance | Baseline benchmark riscv64 vs arm64, then scalar hot paths | 2-4 | RISC-V performance engineer | Medium |
| Performance | RVV or Zbc CRC32C and hashing | 4-8 | RISC-V performance engineer | Low |

## 15. References

- [ververica/ForSt repository](https://github.com/ververica/ForSt)
- [FORST-RELEASE.md](https://github.com/ververica/ForSt/blob/main/FORST-RELEASE.md)
- [ForSt .github/workflows](https://github.com/ververica/ForSt/tree/main/.github/workflows)
- [Commit 5502f06, Add support for linux-riscv64 (#12139)](https://github.com/ververica/ForSt/commit/5502f0672908ce2c5891a3290bdfb57182435adb)
- [Commit 47b424f, cmake -latomic check (#8183)](https://github.com/ververica/ForSt/commit/47b424f4bd51078591e674ff936de5a270530ce2)
- [Commit 7d7e88c, Improve build detect for RISCV (#9366)](https://github.com/ververica/ForSt/commit/7d7e88c7d1b676274f6e77daff88e4b696ff7e06)
- [Commit 8b1df10, fix: build on risc-v (#9215)](https://github.com/ververica/ForSt/commit/8b1df101da2752ea966b3b75cbc8c98e347ac304)
- [facebook/rocksdb PR 12139](https://github.com/facebook/rocksdb/pull/12139) (not verified)
- [facebook/rocksdb issue 10500](https://github.com/facebook/rocksdb/issues/10500) (not verified)
- [facebook/rocksdb issue 11994](https://github.com/facebook/rocksdb/issues/11994) (not verified)
- [PyPI forstjni lookup](https://pypi.org/pypi/forstjni/json)
- [RISE GitLab wheel index lookup](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/forstjni/)
- [Ubuntu resolute forstjni package search](https://packages.ubuntu.com/search?keywords=forstjni&suite=resolute&searchon=names&section=all)
- [RISE members](https://riseproject.dev/members/)
- [RISE Project](https://riseproject.dev)
- [RISE Python wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- Source files read from a shallow clone of https://github.com/ververica/forst at 783f0fc: Makefile, build_tools/build_detect_platform, CMakeLists.txt, java/src/main/java/org/forstdb/util/Environment.java, utilities/transactions/lock/range/range_tree/lib/portability/toku_time.h, INSTALL.md, CONTRIBUTING.md, .circleci/config.yml
