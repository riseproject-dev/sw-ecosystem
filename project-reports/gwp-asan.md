---
title: GWP-ASan
parent: Project Reports
color: red
dependencies:
  - name: LLVM
    relation: build-dependency
    criticality: critical
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: googletest
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="gwp-asan" %}

# GWP-ASan

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** red<br/>
**Scope:** RISC-V (riscv64/linux) support status for GWP-ASan<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

GWP-ASan is a sampling heap-error detector in LLVM compiler-rt (path compiler-rt/lib/gwp_asan in [llvm/llvm-project](https://github.com/llvm/llvm-project)). It is documented at [llvm.org/docs/GwpAsan.html](https://llvm.org/docs/GwpAsan.html). The runtime is portable C++ (guarded pool allocator, stack trace compressor, POSIX and Fuchsia platform files). It is built with -fno-rtti -fno-exceptions -nostdinc++ -pthread -fno-omit-frame-pointer. It has no third-party library dependencies. Its main consumer is Scudo standalone, which links it when COMPILER_RT_HAS_GWP_ASAN is set. The doc page says the implementation "is largely in-flux" and that the long-term goal is to support compiler-rt as the reference implementation.

Governance: GWP-ASan is part of the LLVM Project and has no separate foundation. The license is Apache License v2.0 with LLVM Exceptions (repository LICENSE.TXT; the license is not stated on the GwpAsan doc page). compiler-rt/Maintainers.md lists Christopher Ferris (cferris1000, Google) as the current GWP ASAN maintainer. Mitch Phillips (hctim, Google), who authored the original implementation, is listed as inactive.

Corporate picture: of 17 commits to compiler-rt/lib/gwp_asan since 2024-01-01, Google staff dominate (Vitaly Buka 3, Mitch Phillips 3, plus single commits from Google/Fuchsia authors). Qualcomm's Brian Cain has 2 commits. The Hexagon port is a precedent that maintainers accept community arch enablement (inferred from the merge; review thread not verified). Google and Qualcomm are RISE Premier members ([RISE members](https://riseproject.dev/members/)). That is context only. GWP-ASan is not a RISE project.

Note: projects.yml also tracks a different project, gwpsan (google/gwpsan). It is not GWP-ASan and is not covered here.

## 2. Port History and Upstreaming Timeline

There is no RISC-V port of GWP-ASan. No GWP-ASan-specific RISC-V issue, PR or commit exists in llvm/llvm-project (no matching issues, PRs or commits were found; only unrelated items exist). Related timeline items are listed for context.

| Date | Event | Source |
|---|---|---|
| 2019-05-14 | First GWP-ASan commit, Mitch Phillips, "[GWP-ASan] Initial build files, implementation of PRNG [1]." | llvm-project git history |
| 2019-10-17 | First RISC-V 64-bit sanitizer commit in compiler-rt (Sam Elliott, lowRISC, 00bbe990c5d); reverted the same day by d4b7a60b92c. What landed afterwards was not checked. Not GWP-ASan. | llvm-project git history |
| 2022-07-05 | HWASAN RISC-V commit (Alexey Baturo, 2eac70c1084). Not GWP-ASan. | llvm-project git history |
| 2023-03-18 | Scudo riscv64 support (Jun Sha, 2538e550420). Scudo supports riscv64; GWP-ASan integration was not added. | llvm-project git history |
| 2023 (late) | Discourse question [Query: GWP-ASan support for RISC-V](https://discourse.llvm.org/t/query-gwp-asan-support-for-risc-v/76011). The poster notes common.h only has arm and x86 layouts. Replies not verified. [NEEDS VERIFICATION] | Discourse thread excerpt |
| 2023-10-12 | TSAN riscv64 commit (AdityaK, 46cb8d9a325). Not GWP-ASan. | llvm-project git history |
| 2026-03-30 | GWP-ASan enabled for Hexagon, Brian Cain, Qualcomm (#188410). | llvm-project git history |
| 2026-07-13 | No-op backtrace fallback when execinfo.h is missing (#201266), Brian Cain. | llvm-project git history |

Fully upstream: not applicable, since no riscv64 work exists. The most recent arch addition found is Hexagon. The date when the arch list was first created was not traced.

## 3. Upstream Support Tier

No GWP-ASan-specific tier or platform policy was found (no PLATFORMS.md or SUPPORT.md in the clone; the doc page has none). The general LLVM Community Support Policy applies; it was not read.

Evidence on riscv64: compiler-rt/cmake/Modules/AllSupportedArchDefs.cmake line 82 reads `set(ALL_GWP_ASAN_SUPPORTED_ARCH ${X86} ${X86_64} ${ARM32} ${ARM64} ${HEXAGON})`. RISCV32 and RISCV64 are absent. The same file lists RISCV64 for SANITIZER_COMMON, ASAN, HWASAN, UBSAN, FUZZER and Scudo standalone.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| In ALL_GWP_ASAN_SUPPORTED_ARCH | Yes | Yes | No |
| common.h layout static_asserts | Yes (AllocatorState 56, AllocationMetadata 568) | Yes (same sizes as x86_64) | None |
| GWP-ASan runtime built | Yes (Linux) | Yes (Linux; Android disabled) | No |
| Scudo with GWP_ASAN_HOOKS | Yes | Yes | No (Scudo builds without hooks) |
| Official binaries | Via LLVM and distro compiler-rt | Same | None found |
| CI | Not examined | Not examined | None |

## 4. Technical Architecture and RISC-V-Specific Subsystems

GWP-ASan has no per-architecture source files: no .S files, no arch directories, no JIT, no SIMD dispatch, no ISA extension use (no RVV, Zba or Zbb). `grep -ri riscv compiler-rt/lib/gwp_asan` returns nothing. The only architecture-specific code is the static_assert layout checks in compiler-rt/lib/gwp_asan/common.h (lines 170-195) under `__x86_64__`, `__aarch64__`, `__i386__`, `__arm__` and `__hexagon__`. The chain is #if/#elif with no #else, so a riscv build would compile with no layout check.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Guarded pool allocator core (portable C++) | Built | Built | Portable C++, not built (scalar) |
| common.h layout asserts (crash handler ABI) | Present | Present | Missing |
| CMake arch enablement | Present | Present | Missing |
| Unit tests and check-gwp_asan | Built | Built | Missing (tests skipped) |
| Scudo integration (GWP_ASAN_HOOKS) | Present | Present | Missing |
| Backtrace and segv handler (optional/) | Built | Built | Portable C++, not built |
| Crash handler and out-of-process ABI | Built | Built | Portable but unverified, no layout asserts |

Related: Scudo standalone has riscv64 code (allocator_config.h line 146, `#if SCUDO_RISCV64`, 39-bit VMA). [google/sanitizers issue 1707](https://github.com/google/sanitizers/issues/1707) covers ASan on riscv64 with Sv48/Sv57 (ASan was designed for Sv39). It is not about GWP-ASan, and its relevance to GWP-ASan's memory layout is not established.

## 5. Build System, Cross-Compilation, and Toolchain

Gating, from compiler-rt/cmake/config-ix.cmake: lines 682-684 intersect ALL_GWP_ASAN_SUPPORTED_ARCH with SANITIZER_COMMON_SUPPORTED_ARCH (which includes RISCV64), and lines 1012-1019 set COMPILER_RT_HAS_GWP_ASAN to TRUE only if GWP_ASAN_SUPPORTED_ARCH is non-empty, COMPILER_RT_BUILD_GWP_ASAN and COMPILER_RT_BUILD_SANITIZERS are on, "gwp_asan" is in COMPILER_RT_SANITIZERS_TO_BUILD, and OS_NAME is Linux. On riscv64-linux the supported arch list is empty, so the foreach loop in compiler-rt/lib/gwp_asan/CMakeLists.txt builds no libclang_rt.gwp_asan-riscv64.a. Unit tests (compiler-rt/lib/gwp_asan/tests/CMakeLists.txt line 51) build only if COMPILER_RT_DEFAULT_TARGET_ARCH is in GWP_ASAN_SUPPORTED_ARCH. Scudo standalone's CMakeLists.txt (lines 161-180) adds the gwp_asan dependency and -DGWP_ASAN_HOOKS only if COMPILER_RT_HAS_GWP_ASAN.

No upstream-documented riscv64 command exists. No GWP-ASan-specific build doc, toolchain file or riscv64 Dockerfile exists (BUILDING.md, cmake/riscv64.cmake and Dockerfile.riscv64 do not exist at the repository root). To obtain a runtime, line 82 of AllSupportedArchDefs.cmake would have to be patched to add ${RISCV64}. Not tested.

An untested cross-build skeleton, assembled from the variables found above and not taken from upstream docs:

`cmake -G Ninja -S llvm-project/runtimes -B build -DLLVM_ENABLE_RUNTIMES=compiler-rt -DCMAKE_C_COMPILER=clang -DCMAKE_CXX_COMPILER=clang++ -DCMAKE_C_COMPILER_TARGET=riscv64-linux-gnu -DCMAKE_CXX_COMPILER_TARGET=riscv64-linux-gnu -DCMAKE_ASM_COMPILER_TARGET=riscv64-linux-gnu -DCMAKE_SYSROOT=<riscv64 sysroot> -DCOMPILER_RT_BUILD_GWP_ASAN=ON -DCOMPILER_RT_INCLUDE_TESTS=OFF -DCOMPILER_RT_DEFAULT_TARGET_ONLY=ON`

Relevant flags: COMPILER_RT_BUILD_GWP_ASAN (default ON, compiler-rt/CMakeLists.txt line 88), COMPILER_RT_SANITIZERS_TO_BUILD, COMPILER_RT_BUILD_SANITIZERS, COMPILER_RT_INCLUDE_TESTS. Toolchain minimums are not documented for GWP-ASan; data not available (LLVM's global minimum in llvm/docs/GettingStarted.rst not verified). The tests use -std=c++17.

QEMU: llvm-project's libc CI image ([Dockerfile](https://github.com/llvm/llvm-project/blob/main/.github/workflows/containers/libc/Dockerfile)) has a riscv64 cross toolchain and qemu-user-binfmt, used for libc only. No GWP-ASan riscv64 QEMU instructions exist. Known build failures specific to GWP-ASan on riscv64: none documented, since the build is gated off.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Runtime library (libclang_rt.gwp_asan) | Yes | Yes | No |
| Scudo hooks | Yes | Yes | No |
| Crash handler layout asserts | Yes | Yes | No |
| Unit tests | Yes | Yes | No |

Functional gap: GWP-ASan cannot be built or used on riscv64 at all through the standard build. Performance gaps: none applicable (no SIMD or assembly in the project). Security hardening gap: riscv64 Scudo builds have no sampled guard-page detection of heap overflows and use-after-free. NaN and floating-point semantics: not applicable. Whether the portable code works on riscv64 (page size, mprotect and guard page handling in platform_specific/*_posix.*) is untested and unknown.

## 7. CI/CD Infrastructure

No GWP-ASan riscv64 CI exists. The riscv CI in llvm-project GitHub Actions ([workflows](https://github.com/llvm/llvm-project/tree/main/.github/workflows), 88 entries; the other 83 not reviewed in full) is:

- libc-overlay-tests.yml, job qemu: riscv64-linux-gnu, clang-24, QEMU user-mode on x86 ubuntu-26.04 runners, libc only, on PRs touching libc/**.
- libc-shared-tests.yml, job linux-cross-arch-shared: riscv64 with clang-24 and gcc, QEMU user-mode, libc only.
- libc-fullbuild-tests.yml: riscv32 baremetal (riscv32-unknown-elf), build only. Line 239 sets -DCOMPILER_RT_BUILD_GWP_ASAN=OFF for the Scudo-with-libc configuration.
- test-suite.yml: comment-triggered ("/test-suite") cross-compile of llvm-test-suite for riscv64 (-march=rva23u64 -O3) and code-size comparison. Nothing is executed on riscv64.
- The only compiler-rt workflow is compiler-rt-libc-builtins-tests.yml, with no riscv or gwp strings.

No native riscv64 runners and no RISE runners were found. .gitlab-ci.yml, Jenkinsfile and .cirrus.yml do not exist in the tree. Not checked: lab.llvm.org buildbots, so a riscv64 compiler-rt bot cannot be ruled out.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| GWP-ASan in GitHub Actions | None found (grep of .github shows only the OFF flag) | None found | None |
| Other CI | Many workflows | Cross-compile in test-suite.yml | libc under QEMU; cross-compile size diff |
| Native hardware | x86 GitHub-hosted | Not examined | None |

## 8. Distribution and Release Status

No GWP-ASan-specific riscv64 binary exists on any channel checked.

- PyPI: no gwp-asan or gwp_asan project exists. No wheels.
- RISE wheel index (GitLab): redirects to PyPI, no such project. [wheel builder](https://riseproject.gitlab.io/python/wheel_builder/) does not list it.
- Ubuntu 26.04 (resolute): no package named "GWP-ASan" was found. GWP-ASan is built into compiler-rt, not a standalone package. Launchpad lists libclang-rt-21-dev 1:21.1.8-6ubuntu1 and libclang-rt-22-dev 1:22.1.2-1ubuntu1 for resolute riscv64. Whether they contain libclang_rt.gwp_asan-riscv64.a is not verified; the upstream CMake gating implies they do not.
- Debian: no package named GWP-ASan was found.
- Arch Linux RISC-V: data not available.
- LLVM GitHub releases 23.1.3 to 23.1.7 ([releases](https://github.com/llvm/llvm-project/releases)): notes list Linux X64, Linux ARM64, win64, woa64 and (23.1.3 to 23.1.5) macOS ARM64 builds. No riscv asset was seen, but the asset lists are incomplete, so this is partial.

To get a working binary, a user would need to patch ALL_GWP_ASAN_SUPPORTED_ARCH and build compiler-rt from source. This is untested.

## 9. Dependencies

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| LLVM | build-dependency, critical. Host repo and compiler-rt build | LLVM RISC-V backend exists; GWP-ASan runtime not built because riscv64 is not in the arch list | GWP-ASan unit tests not generated | No GWP-ASan runtime shipped on riscv64 | LLVM Project; Google maintains GWP-ASan |
| CMake | build-dependency, critical. Arch gating is in CMake (AllSupportedArchDefs.cmake, config-ix.cmake) | The gating logic excludes riscv64 | Not applicable | Not applicable | Not examined |
| googletest | test-dependency, optional. Used by gwp_asan unit tests | Tests are skipped on riscv64, so it is not exercised | Not exercised | Not applicable | Not examined |
| compiler-rt sanitizer_common | Optional backtrace, symbolizer, segv handler | Supported (RISCV64 in ALL_SANITIZER_COMMON_SUPPORTED_ARCH) | Not checked | In libclang-rt-*-dev for resolute riscv64 per Launchpad | LLVM Project |
| Scudo standalone allocator | Primary consumer (GWP_ASAN_HOOKS) | Supported (riscv64, 39-bit VMA) but built without GWP-ASan | Not checked | Same packages as above | LLVM Project |
| Linux libc/POSIX (mmap, mprotect, pthread, signals) | OS layer | Generic POSIX code | Not checked | Not applicable | Not applicable |

The riscv64 data for googletest and CMake was not checked in detail. Dependency issue status: data not available; unknown, not "none". The blocker is a missing enablement, not a missing dependency, since sanitizer_common and Scudo both list riscv64.

## 11. Known Bugs and Active Issues

No GWP-ASan riscv64 issue was found: no issue matches "gwp_asan riscv", and "gwp-asan riscv" matches only #59026. A differently titled item could exist.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#59026](https://github.com/llvm/llvm-project/issues/59026) | lld cannot find -lclang_rt.builtins-riscv64 | Closed 2022-11-16 | Low | Builtins link problem, not GWP-ASan |
| [#59228](https://github.com/llvm/llvm-project/issues/59228) | clang_rt.builtins-riscv64 emutls.c build failure | Open (2022-11-28; state not re-verified) | Low | Not GWP-ASan |
| #145281 | Potential deadlock in GWP-ASan signal handler | Open (2025-06-23) | Medium | Generic, not RISC-V specific; the only open GWP-ASan issue with a correctness flavor |
| #60815 | handle error of mprotect properly | Open (2023-02-16) | Low | Generic |
| #60687 | build fails in backtrace_linux_libc.cpp, no execinfo.h on musl | Open (2023) | Low | Generic; related fix #201266 merged 2026-07-13 |
| #57717 | cannot build gwp-asan on armv7 | Open (2022) | Low | Generic |

Correctness bugs specific to GWP-ASan on RISC-V: none found. Benchmark data for GWP-ASan on RISC-V: none found (data not available; the RISE blog list was not verified).

## 12. Objections and Upstream Blockers

No stated objections were found. Technical blocker: riscv64 is absent from ALL_GWP_ASAN_SUPPORTED_ARCH and common.h has no riscv layout block. Open technical questions: guarded-pool and page-size assumptions and VMA layout on riscv64 (not audited). Organizational blockers: no known owner. The maintainer is Google (cferris1000); no RISE involvement was found (RISE wiki DP_05_001 covers ASan and Scudo on riscv64, not GWP-ASan; the page content itself is not verified) [NEEDS VERIFICATION]. Acceptance probability: not assessable from data. The merged Hexagon enablement (#188410) and the SystemZ Scudo precedent ([#166187](https://github.com/llvm/llvm-project/pull/166187), merged 2025-11-26) show arch additions are accepted. The Discourse thread outcome is unknown. [NEEDS VERIFICATION]

## 13. Readiness Assessment

- **Color:** red
- **Release provider:** none
- Not an optimization-purpose project, so the optimization level does not apply.

Justification: GWP-ASan is explicitly not enabled on riscv32/riscv64. [AllSupportedArchDefs.cmake line 82](https://github.com/llvm/llvm-project/blob/main/compiler-rt/cmake/Modules/AllSupportedArchDefs.cmake) sets ALL_GWP_ASAN_SUPPORTED_ARCH to X86, X86_64, ARM32, ARM64 and HEXAGON only, so COMPILER_RT_HAS_GWP_ASAN is false and no riscv64 runtime is built, even though Scudo and other sanitizers list RISCV64. There is no riscv64 CI for GWP-ASan (the only riscv64 CI in [.github/workflows](https://github.com/llvm/llvm-project/tree/main/.github/workflows) is libc under QEMU), no distro or release artifact, and no tracking issue or PR. Confidence is medium: red rests on the explicit arch allowlist, not on a documented runtime failure, and the runtime code is portable C++ that might work if enabled.
Pending work that could change the grade: none found. No open or closed issue or PR enables GWP-ASan on riscv64. The only item is the 2023 Discourse question [Query: GWP-ASan support for RISC-V](https://discourse.llvm.org/t/query-gwp-asan-support-for-risc-v/76011), whose replies are not verified. No RISE involvement was found. The grade would move to orange or better if ${RISCV64} were added to ALL_GWP_ASAN_SUPPORTED_ARCH with common.h layout asserts, Scudo integration and CI, a small patch comparable to the 2026 Hexagon enablement (#188410) by Qualcomm. Not checked: lab.llvm.org buildbots, and no live packages.ubuntu.com check of libclang-rt contents.

## 14. Investment Analysis

RISE check: no RISE work or funding for GWP-ASan was found (RISE feed posts through 2026-07-27 mention none; wiki DP_05_001 covers ASan and Scudo only). No existing work is deducted. All effort figures below are estimates by the author.

### 14.1 Functional Enablement

Add ${RISCV64} (and optionally ${RISCV32}) to ALL_GWP_ASAN_SUPPORTED_ARCH. Add a `__riscv` layout block to common.h. Audit page-size and guarded-pool assumptions on riscv64. Enable Scudo hooks and run the gwp_asan and Scudo unit tests under QEMU and on hardware. The upstream owner is Google (cferris1000).

### 14.2 Performance Optimization

None required. The project has no SIMD or assembly code paths. Data not available: no GWP-ASan benchmark on RISC-V was found.

### 14.3 CI/CD Infrastructure

Add a riscv64 compiler-rt/Scudo/GWP-ASan job (QEMU user-mode on x86 runners, following the libc workflows, or a native runner), or a buildbot. Existing libc riscv64 container images can be reused.

### 14.4 Ecosystem Enablement

Ensure distro libclang-rt packages for riscv64 ship the runtime once upstream enables it. No dependent package ecosystem was identified.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Add RISCV64 to arch list, common.h layout asserts, build and run tests | 2-3 (estimate) | Chip company engineer, upstream review by Google maintainer | High |
| Functional | Enable and test Scudo GWP-ASan hooks on riscv64, audit page size and VMA | 2-4 (estimate) | Chip company engineer | Medium |
| CI/CD | riscv64 compiler-rt/GWP-ASan CI job or buildbot | 1-2 (estimate) | Chip company or RISE | Medium |
| Ecosystem | Verify distro libclang-rt packages ship the riscv64 runtime | 1 (estimate) | Distro maintainers | Low |

## 15. References

- [GWP-ASan documentation](https://llvm.org/docs/GwpAsan.html)
- [llvm/llvm-project repository](https://github.com/llvm/llvm-project)
- [AllSupportedArchDefs.cmake](https://github.com/llvm/llvm-project/blob/main/compiler-rt/cmake/Modules/AllSupportedArchDefs.cmake)
- [llvm-project .github/workflows](https://github.com/llvm/llvm-project/tree/main/.github/workflows)
- [libc CI Dockerfile](https://github.com/llvm/llvm-project/blob/main/.github/workflows/containers/libc/Dockerfile)
- [llvm-project releases](https://github.com/llvm/llvm-project/releases)
- [Discourse: Query: GWP-ASan support for RISC-V](https://discourse.llvm.org/t/query-gwp-asan-support-for-risc-v/76011)
- [google/sanitizers issue 1707](https://github.com/google/sanitizers/issues/1707)
- [llvm-project issue 59026](https://github.com/llvm/llvm-project/issues/59026)
- [llvm-project issue 59228](https://github.com/llvm/llvm-project/issues/59228)
- [llvm-project PR 166187 (scudo SystemZ)](https://github.com/llvm/llvm-project/pull/166187)
- [RISE members](https://riseproject.dev/members/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [RISE wiki DP_05_001 Address Sanitizer](https://wiki.riseproject.dev/display/HOME/DP_05_001+-+Address+Sanitizer)
