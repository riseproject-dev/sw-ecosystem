---
title: pthreadpool
parent: Project Reports
color: orange
dependencies:
  - name: FXdiv
    relation: runtime-dependency
    criticality: critical
  - name: googletest
    relation: test-dependency
    criticality: optional
  - name: benchmark
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="pthreadpool" %}

# pthreadpool

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for pthreadpool<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

pthreadpool is a portable C thread pool library. It offers a C interface with 1D to 6D parallel loops and work-stealing scheduling. The README states it is compatible with Linux (including Android), macOS, iOS, Windows and Emscripten, and describes the repository as a "Google-maintained fork" of Maratyszcza/pthreadpool. Source: [google/pthreadpool](https://github.com/google/pthreadpool). The library is built on C11 atomics and pthreads. The source tree has 44 tracked files and 11,521 lines under src/ (portable-api.c 5651, fastpath.c 2057, threadpool-object.h 1361, pthreads.c 845, shim.c 678, threadpool-atomics.h 386, legacy-api.c 215, threadpool-utils.h 149, threadpool-common.h 96, memory.c 83). License: BSD-2-Clause. GitHub page stats: 229 commits, 31 stars, 14 forks.

Governance: no foundation, no MAINTAINERS, OWNERS, CODEOWNERS, PLATFORMS.md or SUPPORT.md file. CONTRIBUTING.md is the standard Google template (CLA, code review through pull requests). Governance is effectively Google corporate, run through the XNNPACK team. Commit authors by email over all 229 commits (local clone, HEAD 15a6644 dated 2026-09-09):

- Marat Dukhan: 136 commits (66 as maratek@google.com, 53 as maratek@gmail.com, 17 as marat@fb.com). Original author, first commit 2015-08-20.
- Pedro Gonnet (Google): 49 commits, author of the latest commit.
- Zhi An Ng (Google): 11. XNNPACK Team robot (Google): 9. Alexander Shaposhnikov (Google): 4. Quentin Khan (Google): 2. Dillon Sharlet (Google): 2.
- Everton Constantino (Linaro): 2. Five other contributors with one commit each.

Community stance on new ports: Data not available: no policy exists in the repository, and upstream issues and PRs were not reviewed in full. No riscv issues or PRs were found (section 11) [NEEDS VERIFICATION]. RISE: Google LLC is a Premier member of RISE ([RISE members](https://riseproject.dev/members/)). pthreadpool itself is not named on the RISE home page or members page. This is corporate membership, not project participation.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2015-08-20 | First commit in the repository (Marat Dukhan) | Local git log of google/pthreadpool |
| 2021-05-06 | Commit 5556150 "Use Google Benchmark 1.5.3", body "Update Google Benchmark for RISC-V compatibility". This concerns the benchmark dependency, not pthreadpool code. | [commit 5556150](https://github.com/google/pthreadpool/commit/5556150) |
| android-14.0.0_r30 (date not retrieved) | Android's mirror adds -Wno-unused-parameter "to enable building for riscv64". Downstream build-flag fix, not an upstream GitHub item. | [AOSP commit](https://android.googlesource.com/platform/external/pthreadpool/+/refs/tags/android-14.0.0_r30%5E2) |
| 2025-10-20 (snapshot) | Upstream commit 0e6ca13 packaged as 0.0~git20251020.0e6ca13-1 in Debian sid and Ubuntu resolute | [Launchpad source package](https://api.launchpad.net/devel/ubuntu/resolute/+source/pthreadpool), [Debian sources](https://sources.debian.org/api/src/pthreadpool/) |
| 2025-11-17 | libpthreadpool0 published for resolute riscv64 | Launchpad getPublishedBinaries |
| 2026-09-09 | HEAD 15a6644 (Pedro Gonnet), no riscv content | Local clone |

There is no RISC-V port in the upstream sense. `git log -S'riscv'` returned nothing, and a case-insensitive grep for riscv, risc-v, rv64 and __riscv over the HEAD tree found 0 matches. There is no tracking issue, no blocking issue and no proposed solution for a riscv64 port. Key contributors for RISC-V: none. The library runs on riscv64 through its generic C11 and pthreads path, so there is nothing to upstream.

## 3. Upstream Support Tier

No formal tier policy exists. The README lists operating systems only and no architecture list. Evidence from CI ([build.yml at HEAD 15a6644](https://github.com/google/pthreadpool/tree/15a6644ba1c45f1acc16ac1e883efc3e56c6bed2/.github/workflows)): x86 Linux, Linux aarch64, Windows, macOS, iOS and Android are built, and riscv64 is not. No official upstream binaries were verified (Not verified: GitHub releases).

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Formal tier | None stated | None stated | None stated |
| CI | Yes (Linux, Windows, Android x86, Bazel) | Yes (native Linux runner, macOS, Windows ARM, Android) | None |
| Release-blocking | Data not available: no policy found | Data not available | Data not available |
| Upstream-built binaries | Not verified | Not verified | Not verified |
| Distro packages | Ubuntu resolute | Ubuntu resolute | Ubuntu resolute |

## 4. Technical Architecture and RISC-V-Specific Subsystems

pthreadpool has no JIT, no SIMD dispatch, no per-ISA kernels, no assembly files (.S or .s) and no arch/ directory. It is a thread pool, not a compute-kernel library. Architecture-conditional code is a few inline blocks in two headers plus one debug shim:

- src/threadpool-atomics.h (386 lines): `pthreadpool_yield()` (about lines 360-381) uses `__yield()` or inline asm `yield` on ARM, `_mm_pause()` on x86, and otherwise `pthreadpool_fence_acquire()` for the first PTHREADPOOL_SPIN_PAUSE_ITERATIONS spins, then `sched_yield()`. riscv64 takes the fallback. The Zihintpause `pause` hint is not used. Atomics are C11 `<stdatomic.h>` with no per-architecture code.
- src/threadpool-utils.h (149 lines): `fpu_state`, `get_fpu_state`, `set_fpu_state` and `disable_fpu_denormals` handle FPSCR (ARM32), FPCR (AArch64) and MXCSR (x86 SSE). The `#else` branch is `char unused;` with no-op functions, so riscv64 does not save, restore or disable denormals (fcsr is not handled).
- src/pthreads.c line 103: a `__rdtsc()` shim for PTHREADPOOL_DEBUG_LOGGING, guarded by `__ARM_ARCH` and using `mrs cntvct_el0`. On non-ARM, non-x86 builds, debug logging would not compile because `__rdtsc` is undefined. This applies to riscv64.
- src/threadpool-common.h (96 lines): OS and compiler macros. Futex use is keyed on `__linux__` and `__EMSCRIPTEN__`, so riscv64 Linux gets the futex path. Cache line size is fixed at 64 for all architectures.
- Fastpath: PTHREADPOOL_ENABLE_FASTPATH is ON only when CMAKE_SYSTEM_PROCESSOR matches `^(i[3-6]86|AMD64|x86(_64)?)$`. It is OFF on riscv64, so src/fastpath.c is not compiled there.

A search for TODO, FIXME, "not implemented" and "stub" in src/ and include/ found nothing.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Atomics, pool and work-stealing core | scalar (portable C11) | scalar | scalar |
| Spin-wait hint | intrinsic `_mm_pause` | `__yield` or asm `yield` | scalar fallback (fence then `sched_yield`) |
| FP state and denormal control | SSE MXCSR | FPCR asm | missing (no-op placeholder) |
| Fastpath (src/fastpath.c) | enabled | disabled by default [NEEDS VERIFICATION] | disabled |
| Hand-tuned assembly | missing | missing | missing |

The arm64 fastpath entry follows from the CMake regex quoted above, which enables fastpath for x86 only. ISA extensions used on riscv64: none.

## 5. Build System, Cross-Compilation, and Toolchain

No riscv64 build documentation, toolchain file, Dockerfile or script exists upstream. cmake/ contains only DownloadCpuinfo.cmake, DownloadFXdiv.cmake, DownloadGoogleBenchmark.cmake, DownloadGoogleTest.cmake and x64_arm64.toolchain (Windows ARM64). scripts/ has build-android-{arm64,armv7,x86}.sh and build-windows-{arm64,x64,x86}.cmd only.

Build system facts from CMakeLists.txt: CMake minimum 3.5, `PROJECT(pthreadpool C)`, C11 with no extensions, C++11 only when tests or benchmarks are enabled. Options: PTHREADPOOL_LIBRARY_TYPE (default, static, shared), PTHREADPOOL_ALLOW_DEPRECATED_API (ON), PTHREADPOOL_SYNC_PRIMITIVE (default, condvar, futex), PTHREADPOOL_ENABLE_FASTPATH, PTHREADPOOL_BUILD_TESTS and PTHREADPOOL_BUILD_BENCHMARKS (both ON when top-level, OFF as a subproject). Compiler minimums are not stated. CI uses clang-18 and gcc-9 for Bazel. C11 stdatomic needs GCC 4.9 or later or a Clang with stdatomic support; this is an inference, not a documented requirement.

Bazel: BUILD.bazel has config_settings only for k8, arm*, aarch64, x86 and darwin. PTHREADPOOL_USE_CPUINFO=1 is set only for arm, aarch64 and android configs, so riscv64 gets the default 0. cmake/DownloadCpuinfo.cmake exists but CMakeLists.txt does not include it.

Dependencies are downloaded at configure time via ExternalProject: FXdiv (git master, always required, avoid with FXDIV_SOURCE_DIR), googletest (zip d72f9c8aea6817cdf1ca0ac10887f328de7f3da2, avoid with GOOGLETEST_SOURCE_DIR) and Google Benchmark v1.5.3 (avoid with GOOGLEBENCHMARK_SOURCE_DIR).

Commands for riscv64 are not documented upstream. The following are derived from CMakeLists.txt and the CI aarch64 job and were not run:

- Native: `mkdir build && cd build && cmake .. -DCMAKE_BUILD_TYPE=Release -GNinja -DPTHREADPOOL_BUILD_TESTS=ON && cmake --build . -- -j$(nproc) && ctest --output-on-failure --parallel $(nproc)`
- Library only: `cmake .. -DCMAKE_BUILD_TYPE=Release -DPTHREADPOOL_BUILD_TESTS=OFF -DPTHREADPOOL_BUILD_BENCHMARKS=OFF [-DFXDIV_SOURCE_DIR=/path/to/FXdiv]`
- Cross: a user-written toolchain file with CMAKE_SYSTEM_NAME=Linux, CMAKE_SYSTEM_PROCESSOR=riscv64 and a riscv64-linux-gnu-gcc compiler (suggestion, not from the repository), plus the options above.
- QEMU: not used upstream. Running tests under emulation would need qemu-riscv64 user mode and CMAKE_CROSSCOMPILING_EMULATOR.

Known build failures: none found. The Android mirror needed -Wno-unused-parameter for riscv64 (see section 2). Support is inferred from source and CI, not demonstrated by a build or test run.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Thread pool API (1D to 6D loops) | Yes | Yes | Yes (generic path, not tested upstream) |
| Futex sync on Linux | Yes | Yes | Yes |
| Fastpath | Yes | No (per CMake regex) | No |
| Denormal control | Yes | Yes | No |
| Optimized spin hint | Yes | Yes | No |
| Debug logging build | Yes | Yes | Does not compile (`__rdtsc` undefined) |

Functional gaps: PTHREADPOOL_DEBUG_LOGGING does not compile on riscv64. Performance gaps: the fastpath is off and the spin hint is the generic fallback. No benchmark figures were found: Data not available: riscv64 benchmarks for pthreadpool, and RISE pages contain no pthreadpool data. Security hardening gaps: Data not available: not assessed. Floating-point semantics: on riscv64, a caller that relies on denormals being disabled inside pool threads gets different behaviour from ARM and x86, because the denormal control is a no-op. Dependencies are not a functional blocker (section 9).

## 7. CI/CD Infrastructure

Upstream has no riscv64 CI. The .github/workflows directory has exactly four files: build.yml (415 lines), on-pr-approved.yml, on-pr-merge-to-main.yml and on-push.yml. A case-insensitive grep for riscv, risc-v, rv64 and qemu over the whole tree found 0 matches. There is no .gitlab-ci.yml, Jenkinsfile, .cirrus.yml or .travis.yml. Triggers: on-push (push except main, plus workflow_dispatch), on-pr-merge-to-main (push to main, plus workflow_dispatch), on-pr-approved (approved pull_request_review). No schedule.

Runners in [build.yml](https://github.com/google/pthreadpool/tree/15a6644ba1c45f1acc16ac1e883efc3e56c6bed2/.github/workflows): ubuntu-22.04-8core (x86 cmake, bazel, Android), arm-ubuntu-arm-22.04-8core and arm-ubuntu-arm-22.04-4core (aarch64), windows-2022-32core, macos-latest. There is no riscv64 runner and no QEMU step. RISE runners: not used.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Build CI | Linux cmake and bazel, Windows x64 and x86, Android x86 | Native Linux, macOS, iOS, Windows ARM, Android arm64 and armv7 | None |
| Test CI | Yes | Yes | None |
| Runner | ubuntu-22.04-8core, windows-2022-32core | arm-ubuntu-arm-22.04 | None |

The exact job list (iOS jobs, gcc-9 Bazel) is [NEEDS VERIFICATION]. The absence of riscv64 jobs is consistent across all sources.

## 8. Distribution and Release Status

- Ubuntu 26.04 (resolute) riscv64: libpthreadpool0 and libpthreadpool-dev 0.0~git20251020.0e6ca13-1 are Published (pocket Release, universe, published 2025-11-17). A libpthreadpool0-dbgsym package is also listed in one result. The same version is published on armhf, amd64, ppc64el, amd64v3, s390x and arm64. Source: [Launchpad](https://api.launchpad.net/devel/ubuntu/resolute/+source/pthreadpool).
- Debian: sid at 0.0~git20251020.0e6ca13-1.1, trixie at 0.0~git20240616.560c60d-1, bookworm at 0.0~git20210507.1787867-1 ([Debian sources](https://sources.debian.org/api/src/pthreadpool/)). riscv64 build status for these Debian suites was not checked.
- PyPI: no project named pthreadpool on PyPI, so no wheels. RISE GitLab PyPI index: no such project.
- Arch Linux RISC-V: Data not available: package status not determined.
- Upstream GitHub releases: Not verified, so riscv64 release assets are unverified.
- Fedora, npm, Maven, OCI: Data not available: not checked.

To get a working binary, install libpthreadpool-dev from Ubuntu 26.04 or build from source with the commands in section 5. The packaging diff was not checked for riscv64 patches.

## 9. Dependencies

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| FXdiv | runtime-dependency, critical. Header-only fast integer division, linked PRIVATE | OK, inferred from role (source not read). Ubuntu builds libfxdiv-dev on riscv64 | No evidence of test runs | Ubuntu 26.04 riscv64 has libfxdiv-dev 0.0~git20200417.b408327-4build1 (universe). No upstream tagged releases checked. pthreadpool pins commit 63058eff in WORKSPACE, which differs from Ubuntu's b408327 | No riscv64 issues or PRs found |
| googletest | test-dependency, optional | Debian sid 1.18.0-1 riscv64 build confirmed [NEEDS VERIFICATION] | Not run upstream. Open issue #3756 "GetThreadCountTest.ReturnsCorrectValue fails on risc-v64" | Ubuntu 26.04 riscv64 has libgtest-dev and googletest 1.17.0-1build1 (universe) | Affects tests only |
| benchmark | test-dependency, optional | OK: RISC-V cycleclock support merged in PRs #833, #1549, #1802 | Not verified upstream | Ubuntu 26.04 riscv64 has libbenchmark-dev 1.9.1-1build1 (universe). Latest v1.9.5 (2026-01-21) [NEEDS VERIFICATION] | 0 riscv64 issues |
| Threads (glibc libpthread) | System pthreads | OK | OK | Part of glibc | None |
| cpuinfo (pytorch/cpuinfo) | Download script only, not used by the CMake build | riscv64 supported since PR #190 (2023-11) | QEMU riscv64 CI (PR #219, #295) | Ubuntu 26.04 riscv64 has libcpuinfo-dev 0.0~git20250905.877328f-1 | Open riscv PRs #148, #200, #456 |

Bazel tooling dependencies (rules_cc, rules_license, rules_python, bazel_skylib, platforms) are build-time only. There are no JIT, crypto, compression or allocator dependencies. The Ubuntu results come from Launchpad. The dependency table figures for FXdiv, googletest and benchmark are [NEEDS VERIFICATION] where not backed by a cited source. No dependency blocks the riscv64 build.

## 11. Known Bugs and Active Issues

No issues, PRs or commits matching riscv, riscv64 or risc-v were found in google/pthreadpool, and none in Maratyszcza/pthreadpool. Not verified: full issue and PR lists, so these zero results are [NEEDS VERIFICATION].

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| None found | No riscv64 issue or PR in google/pthreadpool | n/a | n/a | Not verified against full lists |
| googletest #3756 | GetThreadCountTest.ReturnsCorrectValue fails on risc-v64 | Open | Low | Test dependency, not pthreadpool |
| Source observation | PTHREADPOOL_DEBUG_LOGGING does not compile on riscv64 (`__rdtsc` undefined, src/pthreads.c line 103) | Not filed | Low | Debug builds only |
| Source observation | No denormal or FPU-state handling on riscv64 (src/threadpool-utils.h) | Not filed | Medium for denormal-sensitive callers | Behaviour differs from ARM and x86 |

Correctness bugs: none verified. The two source observations above are behavioural differences found by code reading, not reported bugs. No riscv64 performance or correctness benchmarks exist in the findings.

## 12. Objections and Upstream Blockers

Stated objections: none found (no riscv issue or PR to carry any). Technical blockers: none for building. Gaps are the missing denormal handling, the unused `pause` hint and the debug-logging compile failure. Organizational blockers: no riscv64 CI runner or QEMU job upstream. Acceptance probability: Data not available: no maintainer statement on new ports exists. Google is the sole corporate maintainer and a RISE Premier member, and the Android mirror already accepted a riscv64 build-flag fix. A small CI or code patch would go through the standard Google CLA and pull request review (CONTRIBUTING.md). No estimate of acceptance can be sourced.

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** distro

Justification: Upstream [build.yml](https://github.com/google/pthreadpool/tree/15a6644ba1c45f1acc16ac1e883efc3e56c6bed2/.github/workflows) (HEAD 15a6644, 2026-09-09) covers x86, aarch64, Windows, macOS and Android only, with no riscv64 or QEMU job, and there are 0 riscv issues or PRs. Ubuntu 26.04 (resolute) ships [libpthreadpool0 and libpthreadpool-dev 0.0~git20251020.0e6ca13-1](https://api.launchpad.net/devel/ubuntu/resolute/+source/pthreadpool) on riscv64, but its packaging diff was not checked for riscv64 patches. Under the skill's distribution floor, unknown patch status gives orange, not yellow. The project is a portable C11/pthreads thread pool, not an optimization-purpose library, so the optimization modifier does not apply. The shared Android riscv64 fix ([AOSP commit](https://android.googlesource.com/platform/external/pthreadpool/+/refs/tags/android-14.0.0_r30%5E2)) was only a -Wno-unused-parameter build flag. Not verified: upstream releases, issues and PRs beyond keyword matches and the git history.

Pending work that could change the grade: none found. There are no open riscv64 PRs or issues upstream (none found; full lists not verified). RISE involvement is indirect only: ExecuTorch wheel builds in riseproject-dev/python-wheels vendor pthreadpool (Not verified: file contents) [NEEDS VERIFICATION], and Google is a RISE Premier member. Upgrading to yellow needs the Debian/Ubuntu packaging diff to be confirmed free of riscv64 patches. Upgrading further needs an upstream riscv64 CI job, ideally build plus tests under QEMU or native runners. Known minor gaps: no denormal/FPU-state handling on riscv64 in src/threadpool-utils.h, the Zihintpause `pause` hint is unused, and PTHREADPOOL_DEBUG_LOGGING would not compile on non-ARM, non-x86 builds. Dependencies (FXdiv, googletest, benchmark) are not blockers; googletest issue #3756 affects tests only.

## 14. Investment Analysis

RISE check before sizing: the 40 posts in the RISE blog sitemap contain no mention of pthreadpool, the RISE wheel builder index lists 75 packages without pthreadpool, and no repository named pthreadpool exists in org riseproject-dev. 19 code hits were found, of which the python-wheels ExecuTorch workflow and patches (1.4.1, 1.5.0, 1.5.1) reference pthreadpool. Funded work: none found. The blog list was dynamically rendered, so absence is not fully proven. Effort figures below are estimates by the author, not derived from findings.

### 14.1 Functional Enablement

Remove the debug-logging compile failure on non-ARM, non-x86 builds, and add riscv64 denormal handling through fcsr (or document that it is unsupported). Small, self-contained patches to src/pthreads.c and src/threadpool-utils.h.

### 14.2 Performance Optimization

Use the Zihintpause `pause` hint in `pthreadpool_yield()`. Evaluate whether enabling the fastpath on riscv64 is worthwhile; this needs benchmark data that does not exist yet. No benchmark baseline was found.

### 14.3 CI/CD Infrastructure

Add a riscv64 job to upstream build.yml, either under QEMU user mode or on a native runner, running the CMake build and ctest. Confirm the Ubuntu and Debian packaging diff has no riscv64 patches (this step alone moves the grade to yellow).

### 14.4 Ecosystem Enablement

pthreadpool is a transitive dependency of ExecuTorch and XNNPACK, among others, and is already vendored in the RISE ExecuTorch wheel builds. No separate package ecosystem work applies.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Fix debug logging build on riscv64 | 0.5 | Upstream patch (Google review) | Low |
| Functional | riscv64 fcsr denormal handling | 1 | Upstream patch | Medium |
| Performance | Zihintpause spin hint, fastpath evaluation | 2 | Upstream patch plus benchmarking | Low |
| CI/CD | riscv64 build and ctest job (QEMU or native) | 1 to 2 | Upstream patch | High |
| CI/CD | Audit Debian/Ubuntu packaging diff for riscv64 patches | 0.5 | Internal | High |

## 15. References

- [google/pthreadpool repository](https://github.com/google/pthreadpool)
- [pthreadpool .github/workflows at HEAD 15a6644](https://github.com/google/pthreadpool/tree/15a6644ba1c45f1acc16ac1e883efc3e56c6bed2/.github/workflows)
- [Commit 5556150, Use Google Benchmark 1.5.3](https://github.com/google/pthreadpool/commit/5556150)
- [AOSP pthreadpool commit, riscv64 build flag (android-14.0.0_r30)](https://android.googlesource.com/platform/external/pthreadpool/+/refs/tags/android-14.0.0_r30%5E2)
- [Launchpad pthreadpool source package, Ubuntu resolute](https://api.launchpad.net/devel/ubuntu/resolute/+source/pthreadpool)
- [Debian sources API for pthreadpool](https://sources.debian.org/api/src/pthreadpool/)
- [RISE members](https://riseproject.dev/members/)
- [RISE home page](https://riseproject.dev)
- [pytorch/cpuinfo riscv64 CI commit](https://chromium.googlesource.com/external/github.com/pytorch/cpuinfo/+/9484a6c590f831a30c1eec1311568b1a967a89dc)
- [RISE wheel builder index](https://riseproject.gitlab.io/python/wheel_builder/)
