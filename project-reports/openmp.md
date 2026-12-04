---
title: OpenMP
parent: Project Reports
color: orange
dependencies:
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: LLVM
    relation: build-dependency
    criticality: critical
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: hwloc
    relation: runtime-dependency
    criticality: optional
  - name: libffi
    relation: runtime-dependency
    criticality: optional
  - name: elfutils
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="openmp" %}

# OpenMP

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange<br/>
**Scope:** RISC-V (riscv64/linux) support status for OpenMP<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

OpenMP is an API specification for shared-memory parallelism, not a software package. The [OpenMP ARB site](https://www.openmp.org/) lists the OpenMP 6.1 specification release (Nov 12, 2026), a public comment draft (TR15, Jul 9, 2026) and a Python Language Subcommittee formed in April 2026. The site hosts no implementation code and no riscv or RISC-V mention was found in the text searched. The specification is architecture-neutral.
Governance: the OpenMP Architecture Review Board (ARB) is a non-profit corporation that owns the OpenMP brand and approves new specification versions ([about us](https://www.openmp.org/about/about-us/)). Members are permanent (vendors) or auxiliary. It is a standards body, not a code foundation. Representatives listed on the [members page](https://www.openmp.org/about/members/) include HPE, IBM, Intel, NEC, NextSilicon, NVIDIA, SiFive (Alexey Bataev) and SUSE, plus research institutions. Name-to-organization pairing came from stripped HTML and may be offset by one. SiFive, NVIDIA and NextSilicon are also [RISE members](https://riseproject.dev/members/). OpenMP and the ARB are not RISE members.

The software that matters on riscv64 is the implementations: LLVM libomp (in llvm-project) and GCC libgomp. They have their own governance, which was not researched. No licence for the specification is stated on the pages read. No tier policy or community stance on new ports was found; Data not available: openmp.org pages address no architectures.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2019-03-27 | D59880 "[WIP] RISCV64 port" posted by Ferran Pallares Roca. Tested on HiFive Unleashed with a downstream LLVM, all tests passed including OMPT. | [openmp-commits](https://lists.llvm.org/pipermail/openmp-commits/2019-March/005693.html) |
| 2019-07-25 | r367021 "[OpenMP] RISCV64 port" committed by Jonas Hahnfeld (patch by Ferran Pallares), 19 files, merged. | [openmp-commits](https://lists.llvm.org/pipermail/openmp-commits/2019-July/006441.html) |
| 2021 | FreeBSD D30862 "devel/llvm12: enable OPENMP on riscv64" [NEEDS VERIFICATION: single source]. | [FreeBSD review](https://reviews.freebsd.org/D30862) |
| Date not verified | Fix for "Unknown or unsupported architecture" libomp build error on RISC-V (D138241) [NEEDS VERIFICATION: single source]. | [llvm-epi commit](https://repo.hca.bsc.es/gitlab/rferrer/llvm-epi/-/commit/622d329148bd59c92ca1b2e891a25b4600c361fc) |
| 2024-07 onward | llvm-project PR #99494 "[OpenMP][RISCV] Add riscv32 support"; open, not merged. On 2024-11-24 a reviewer reported several OpenMP_VV tests failing on riscv64 and asked to improve riscv64 first. | [PR #99494](https://github.com/llvm/llvm-project/pull/99494), [reviewer message](https://lists.llvm.org/pipermail/openmp-commits/2024-November/030564.html) |
| 2026-07-24 | llvm-project #156914 "FIX some OMPT tests that fail on RISC-V", merged. | [PR #156914](https://github.com/llvm/llvm-project/pull/156914), [googlesource commit](https://llvm.googlesource.com/llvm-project/openmp/+/51ca911d361a8fb88f568f0d7d1ad8f57bfeadbe) |

Key contributors: Ferran Pallares Roca (original port; the Barcelona Supercomputing Center is reportedly the motivation), Jonas Hahnfeld (committer), wangpc-pp (riscv32 PR author). Organizations other than BSC were not established.

Discrepancies: one source described PR #99494 as merged; the PR page shows it open, and a grep of the current libomp tree found no riscv32 code, so it is not merged. For #156914 the PR page shows merge SHA 4e19543b1a85e635a8c663081bfdf42488795623 while googlesource shows 51ca911d361a8fb88f568f0d7d1ad8f57bfeadbe; not reconciled. The first release containing r367021 was not verified.

Fully upstream: riscv64 libomp is in llvm-project since 2019. Debian still carries a patch (see section 8), so distribution builds are patched. GCC libgomp has a riscv64 entry in configure.tgt (section 4).

## 3. Upstream Support Tier

No formal tier policy for OpenMP riscv64 was found. Data not available: openmp.org has no port tiers; any tiering would belong to the LLVM or GCC target policy, which was not researched.

Evidence: riscv64 is a listed libomp architecture in [runtime/CMakeLists.txt](https://raw.githubusercontent.com/llvm/llvm-project/main/openmp/runtime/CMakeLists.txt) and in the libomp README. The libomp documentation reportedly enables OMPT by default on RISCV64 Linux [NEEDS VERIFICATION]. No OpenMP riscv64 CI was found (section 7). No release-blocking status was found.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| libomp arch supported | Yes (x86_64) | Yes (aarch64) | Yes (riscv64) |
| Dedicated OpenMP CI | LLVM buildbot openmp-clang-x86_64-linux-debian and others | Data not available: not checked | None found |
| OMPT on by default | Yes [NEEDS VERIFICATION] | Yes [NEEDS VERIFICATION] | Yes [NEEDS VERIFICATION] |
| Tier policy | Data not available | Data not available | Data not available |

## 4. Technical Architecture and RISC-V-Specific Subsystems

Findings are from a sparse clone of llvm-project at HEAD 338349526ef2b45bc427c35cd07fb7d42fa0079a (2026-12-04) and a separate sparse clone of GCC libgomp. Nothing was built or run.

| Component | amd64 | arm64 | riscv64 | Quality |
|---|---|---|---|---|
| `__kmp_invoke_microtask` (libomp, z_Linux_asm.S lines 1932-2097) | Data not available | Data not available | Present, hand-written assembly (about 139 non-blank lines), passes a0-a7 then stack, handles OMPT exit frame | Full |
| Portable C++ `__kmp_invoke_microtask` (kmp_invoke_microtask.cpp) | Data not available | Data not available | Enabled for KMP_ARCH_RISCV64 alongside PPC64 and LOONGARCH64 | Generic |
| Atomics and barriers (kmp_os.h) | Data not available | Data not available | `KMP_MB()` is `__sync_synchronize()`, atomics via compiler builtins | Scalar, untuned |
| Affinity syscalls (kmp_affinity.h line 281) | Data not available | Data not available | sched_setaffinity=122, sched_getaffinity=123 | Full |
| Reduction method selection (kmp_runtime.cpp) | Data not available | Data not available | Shared 64-bit group, teamsize cutoff 4, no riscv tuning | Generic |
| Tick counter (KMP_HAVE_TICK_TIME) | Data not available | Data not available | Missing, generic clock path | Missing |
| Spin-wait pause (KMP_CPU_PAUSE) | Data not available | Data not available | Not defined for riscv (no Zihintpause use) | Missing |
| Vector (RVV), Zbb or other extensions | n/a | n/a | None found | Missing |
| Offload host plugin | Data not available | Data not available | Triple mapping riscv64-unknown-linux-gnu in offload CMake and plugins/host rtl.cpp; no assembly | Build and detection only |
| GCC libgomp | Data not available | Data not available | No libgomp/config/linux/riscv; only a `riscv64*-*-linux*` entry in configure.tgt; generic Linux futex and C code | Generic |

Other arch code: kmp_platform.h detects `__riscv && __riscv_xlen == 64`; CMake files (CMakeLists.txt, LibompGetArchitecture.cmake, config-ix.cmake, LibompMicroTests.cmake, LibompUtils.cmake) select riscv64; test/ompt/callback.h has a riscv branch keyed on `__riscv_compressed`. There is no JIT and no SIMD dispatch. There is no riscv32 code in the tree.

## 5. Build System, Cross-Compilation, and Toolchain

The [runtime CMakeLists.txt](https://raw.githubusercontent.com/llvm/llvm-project/main/openmp/runtime/CMakeLists.txt) autodetects LIBOMP_ARCH from the host triple or LLVM_TARGET_ARCH; cross builds should pass `-DLIBOMP_ARCH=riscv64`. Valid values include riscv64. Options include LIBOMP_USE_HWLOC (default FALSE), LIBOMP_OMPT_SUPPORT and LIBOMP_OMPD_SUPPORT (autodetected defaults), and LIBOMP_ENABLE_SHARED (default TRUE). The summarised file states no minimum compiler versions. [NEEDS VERIFICATION: not confirmed against the raw file text.]

Unverified command skeleton (assembled from the LLVM docs, not from a riscv64 source): `cmake -G Ninja -S llvm -B build -DCMAKE_BUILD_TYPE=Release -DLLVM_ENABLE_RUNTIMES=openmp -DLIBOMP_ARCH=riscv64 -DCMAKE_C_COMPILER=riscv64-linux-gnu-gcc -DCMAKE_CXX_COMPILER=riscv64-linux-gnu-g++`.

The [LLVM OpenMP FAQ](https://openmp.llvm.org/SupportAndFAQ.html) says runtime builds as an LLVM project are two-stage and that libomptarget should be built from one monorepo checkout. It says nothing about RISC-V. Data not available: required toolchain versions and reasons, Dockerfile, QEMU usage. The riscv64 `libomp_check_variable` unknown-architecture failure is not confirmed to be RISC-V related.

Known build failures (titles only; Data not available: issue bodies): [#87026](https://github.com/llvm/llvm-project/issues/87026) "[riscv][openmp] libomp build fails on risc-v", [#99427](https://github.com/llvm/llvm-project/issues/99427) riscv32 build failure.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Parallel regions, microtask invoke | Supported | Supported | Supported (asm) |
| Thread affinity | Supported | Supported | Supported (syscall numbers in tree) |
| OMPT | Supported | Supported | Enabled by default [NEEDS VERIFICATION], test fixes landed 2026-07 |
| Spin-wait pause hint | Data not available | Data not available | Missing |
| Hardware tick counter | Data not available | Data not available | Missing |
| Vector-aware tuning | Data not available | Data not available | Missing |
| riscv32 | n/a | n/a | Not merged |
| Offload to host plugin | Data not available | Data not available | Triple mapping present |

Functional gaps: the port is functionally complete for Linux according to the code read; a reviewer reported OpenMP_VV test failures on riscv64 in November 2024 without naming tests ([message](https://lists.llvm.org/pipermail/openmp-commits/2024-November/030564.html)). Whether these are fixed is Data not available. Performance gaps: no benchmark data was found. Security hardening and NaN or floating-point semantics: Data not available, not searched.

## 7. CI/CD Infrastructure

No dedicated OpenMP riscv64 CI was found. The [LLVM buildbot builder list](https://lab.llvm.org/buildbot/api/v2/builders) has no riscv64 OpenMP builder [NEEDS VERIFICATION: builder list not checked against raw data]. Its OpenMP builders are x86_64, s390x and GPU offload (for example openmp-clang-x86_64-linux-debian, openmp-gcc-x86_64-linux-debian, openmp-s390x-linux). RISC-V builders are clang and libc: clang-rv64gc-qemu-user-single-stage, clang-riscv-rva20-2stage, clang-riscv-rva23-2stage, clang-riscv-gauntlet, clang-riscv-x60-mrvv-vec-bits-2stage, libc-riscv64-debian-dbg and others. Their configuration was not read, so whether they run libomp tests is unverified. GCC libgomp CI was not checked. RISE runner usage for OpenMP: none found. [arXiv 2408.11777](https://arxiv.org/abs/2408.11777) on OpenMP CI/CD covers NVIDIA, AMD and Intel hardware and does not mention RISC-V.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Dedicated OpenMP buildbot | Yes | Data not available | None found |
| Generic clang/libc buildbot | Yes | Data not available | Yes (clang-riscv-*, libc-riscv64-*), libomp coverage unverified |
| Hardware | Data not available | Data not available | Includes x60 (clang-riscv-x60-mrvv-vec-bits-2stage) and QEMU user builders |

## 8. Distribution and Release Status

OpenMP has no binary release. There is no PyPI project "openmp" ([JSON API](https://pypi.org/pypi/openmp/json) and [simple index](https://pypi.org/simple/openmp/) both return 404) and the RISE wheel index has none. The runtimes ship with toolchains.

| Channel | riscv64 status | Evidence |
|---|---|---|
| Arch Linux RISC-V | `openmp-23.1.5-1-riscv64.pkg.tar.zst` in extra; also rocm-openmp 7.2.4 | [repo listing](https://archriscv.felixc.at/repo/extra/) |
| Arch Linux RISC-V gcc-libs | gcc-libs 16.2.1 in core, which includes libgomp (inference, package not opened) | [repo listing](https://archriscv.felixc.at/repo/core/) |
| Debian | libomp listings mention riscv64; no per-package page confirmed [NEEDS VERIFICATION] | [Debian search](https://packages.debian.org/search?keywords=libomp&suite=sid&searchon=names) |
| Debian patch | omp-riscv64.patch in llvm-toolchain 18, 20, 21, defining affinity syscall numbers (122) [NEEDS VERIFICATION: single source] | [patch in -21](https://sources.debian.org/src/llvm-toolchain-21/1%3A21.1.7-1/debian/patches/omp-riscv64.patch) |
| Alpine | openmp-dev and openmp-bitcode on riscv64 (page reachable, version 18.1.8-r3 not verified) | [openmp-dev](https://pkgs.alpinelinux.org/package/edge/community/riscv64/openmp-dev) |
| FreeBSD | Enabled in llvm12 port in 2021 [NEEDS VERIFICATION] | [D30862](https://reviews.freebsd.org/D30862) |
| Ubuntu 26.04 | Launchpad query: libgomp1 16-20260322-1ubuntu1, libomp5 1:22.1.2-1ubuntu1, libomp-dev 1:21.1.6-71, libomp-21-dev 1:21.1.8-6ubuntu1, libomp-20-dev 1:20.1.8-2ubuntu8 published on riscv64. Not verified: packages.ubuntu.com listing. | Launchpad API (no public link retained) |

Discrepancy: the Debian patch is carried while the current tree contains the affinity syscall numbers (kmp_affinity.h line 281), so the patch may be stale; its contents were not read.

User action: install the distro libgomp (GCC) or libomp (LLVM) package; no manual build is needed on the distributions above.

## 9. Dependencies

OpenMP is a specification; dependencies are those of its implementations. Roles of hwloc, libffi and elfutils come from background knowledge of the build systems and were not confirmed from source files, except that LIBOMP_USE_HWLOC exists as an option (default FALSE). No riscv64 test status was checked for any dependency. Data not available: transitive dependencies.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| CMake | Build system for LLVM and libomp (build-dependency, critical) | Ubuntu 26.04 cmake 4.2.3-2ubuntu2 | Data not available | Shipped in Ubuntu | See [cmake report](project-reports/cmake.md) |
| LLVM | Hosts libomp, the Clang OpenMP runtime (build-dependency, critical) | Ubuntu libomp packages above | Data not available | Shipped in Ubuntu | See [llvm report](project-reports/llvm.md) |
| GCC | Hosts libgomp, the GCC OpenMP runtime (build-dependency, critical) | Ubuntu libgomp1 16-20260322-1ubuntu1, gcc-15 15.2.0-16ubuntu1 | Data not available | Shipped in Ubuntu | See [gcc report](project-reports/gcc.md) |
| hwloc | Optional topology library for affinity (runtime-dependency, optional) | Ubuntu libhwloc-dev 2.13.0-2 | Data not available | Shipped in Ubuntu | No report exists |
| libffi | Optional, used by offload plugins (runtime-dependency, optional) | Ubuntu libffi-dev 3.5.2-4 | Data not available | Shipped in Ubuntu | See [libffi report](project-reports/libffi.md) |
| elfutils | Optional, libelf for offload plugins (runtime-dependency, optional) | Ubuntu libelf-dev 0.194-4 | Data not available | Shipped in Ubuntu | See [elfutils report](project-reports/elfutils.md) |

Deep-dive: none of the dependencies has OpenMP-specific JIT, SIMD or crypto code. The numerics-relevant code is the libomp assembly routine in section 4. Recursion to deeper levels was not performed. Ubuntu versions come from Launchpad [NEEDS VERIFICATION: single source].

## 11. Known Bugs and Active Issues

Data not available: issue bodies; only titles are known.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#87026](https://github.com/llvm/llvm-project/issues/87026) | [riscv][openmp] libomp build fails on risc-v | Unknown | Unknown | Title only [NEEDS VERIFICATION] |
| [#99427](https://github.com/llvm/llvm-project/issues/99427) | OpenMP project can't be built on riscv32 platforms | Unknown | Unknown | riscv32, title only |
| [#166861](https://github.com/llvm/llvm-project/issues/166861) | LIBOMP: libomp_check_variable(): LIBOMP_ARCH = is unknown | Unknown | Unknown | RISC-V relation unconfirmed |
| [#132417](https://github.com/llvm/llvm-project/issues/132417) | Multi-architecture support broken | Unknown | Unknown | Relevance unknown |
| [PR #99494](https://github.com/llvm/llvm-project/pull/99494) | Add riscv32 support | Open | n/a | Author says correctness is hard to guarantee |
| #35661 | OMPT test issue referenced by #156914 | Not read | Unknown | Candidate OMPT/RISC-V tracking issue |

Correctness: the OpenMP_VV riscv64 failures reported 2024-11-24 are the only correctness signal; failing tests were not named and no tracking issue was found. GCC Bugzilla and distro trackers were not searched.

## 12. Objections and Upstream Blockers

No stated objections to riscv64 support were found; the port has been upstream since 2019. Technical blockers: the riscv32 PR is stalled on riscv64 test failures and difficulty of testing. Organizational blockers: no riscv64 OpenMP CI was found, so regressions are not caught upstream. Acceptance probability for further riscv64 patches cannot be estimated from the findings; Data not available.

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** distro

Justification: OpenMP (openmp.org) is an architecture-neutral specification, so the grade rests on its implementations, mainly LLVM libomp. No dedicated riscv64 OpenMP CI was found: the [LLVM buildbot builder list](https://lab.llvm.org/buildbot/api/v2/builders) has no riscv64 OpenMP builder, and whether the clang-riscv-* builders run libomp tests was not checked. The distribution floor applies. libomp has been upstream for riscv64 since [r367021 (2019-07-25)](https://lists.llvm.org/pipermail/openmp-commits/2019-July/006441.html), and riscv64 libomp is shipped by Debian, Alpine and Arch RISC-V (openmp 23.1.5). Debian still carries [omp-riscv64.patch](https://sources.debian.org/src/llvm-toolchain-21/1%3A21.1.7-1/debian/patches/omp-riscv64.patch), so the build is patched, which gives orange rather than yellow. Debian and Alpine evidence is not verified against package pages and the Ubuntu 26.04 packages.ubuntu.com listing is not verified, so confidence is medium-low.

Pending work that could change the grade: riscv32 PR #99494 is open and unmerged; a reviewer reported OpenMP_VV failures on riscv64 in Nov 2024. #156914 (OMPT test fix) merged 2026-07-24. RISE tracked OpenMP as [CT_01_015](https://lf-rise.atlassian.net/wiki/spaces/HOME/pages/8591194/CT_01_015+-+OpenMP), now archived and moved to riseproject-dev/compilers-and-toolchains-wg issue 58 (content not verified). No RISE-funded OpenMP port was found. The grade could rise to yellow or higher if riscv64 libomp CI runs on the LLVM buildbot, if the Debian patch is shown to be stale, or if GCC libgomp riscv64 CI is found. Not verified: GCC libgomp CI, GitHub issue tracker status and the Ubuntu 26.04 packages.ubuntu.com listing.

## 14. Investment Analysis

RISE involvement found: only the archived CT_01_015 tracking item (snippet: GCC OpenMP "operational for some time", LLVM OpenMP in-tree and out-of-tree builds moved to 1H2025 [NEEDS VERIFICATION: single source]) and wheel patches in riseproject-dev/python-wheels that switch dynamic or guided OpenMP loops to `schedule(static)` for xgboost-cpu, scikit-bio, rawpy and phono3py. The patch contents and reasons were not read. No RISE-funded libomp or libgomp work, and no RISE blog post on OpenMP, was found (blog feed not fully verified). Effort figures below are planning estimates by the author, not derived from the findings.

### 14.1 Functional Enablement

Triage and re-run the OpenMP_VV suite on riscv64 against current LLVM, file a tracking issue, and fix failures. Confirm whether the Debian patch is stale and, if so, have it dropped.

### 14.2 Performance Optimization

The tree has no Zihintpause spin-wait hint, no tick-counter and no RVV tuning. Add `KMP_CPU_PAUSE` and a timer, then measure. No benchmark baseline exists; one must be created first.

### 14.3 CI/CD Infrastructure

Add a riscv64 libomp builder (check-openmp) to the LLVM buildbot, and verify GCC libgomp testsuite coverage on riscv64.

### 14.4 Ecosystem Enablement

Not applicable beyond distro packaging; investigate the python-wheels `schedule(static)` patches to see if they point to a libomp or libgomp scheduling defect.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Run OpenMP_VV on riscv64, triage failures, open tracking issue | 3-4 | RISE compilers and toolchains WG | High |
| Functional | Verify and drop Debian omp-riscv64.patch | 1 | Debian maintainers with RISE | Medium |
| Performance | Zihintpause spin-wait and tick counter in libomp, benchmark | 3-5 | Compiler vendor | Medium |
| CI/CD | riscv64 libomp builder on LLVM buildbot | 2-3 | RISE with LLVM buildbot admins | High |
| CI/CD | Confirm GCC libgomp riscv64 test results | 1 | RISE | Medium |
| Ecosystem | Root-cause the schedule(static) wheel patches | 1-2 | RISE python-wheels | Low |

## 15. References

- [OpenMP ARB home](https://www.openmp.org/)
- [OpenMP ARB about us](https://www.openmp.org/about/about-us/)
- [OpenMP ARB members](https://www.openmp.org/about/members/)
- [RISE members](https://riseproject.dev/members/)
- [D59880 review thread (2019-03)](https://lists.llvm.org/pipermail/openmp-commits/2019-March/005693.html)
- [r367021 RISCV64 port commit message](https://lists.llvm.org/pipermail/openmp-commits/2019-July/006441.html)
- [googlesource mirror of the RISCV64 port](https://llvm.googlesource.com/openmp/+/b9b98019a08fabd76e4d5b3f161702c3696ccd33%5E)
- [llvm-project PR #99494 (riscv32)](https://github.com/llvm/llvm-project/pull/99494)
- [openmp-commits 2024-11 reviewer message](https://lists.llvm.org/pipermail/openmp-commits/2024-November/030564.html)
- [llvm-project PR #156914](https://github.com/llvm/llvm-project/pull/156914)
- [googlesource commit 51ca911d for #156914](https://llvm.googlesource.com/llvm-project/openmp/+/51ca911d361a8fb88f568f0d7d1ad8f57bfeadbe)
- [llvm-epi build fix commit](https://repo.hca.bsc.es/gitlab/rferrer/llvm-epi/-/commit/622d329148bd59c92ca1b2e891a25b4600c361fc)
- [FreeBSD D30862](https://reviews.freebsd.org/D30862)
- [Debian omp-riscv64.patch (llvm-toolchain-21)](https://sources.debian.org/src/llvm-toolchain-21/1%3A21.1.7-1/debian/patches/omp-riscv64.patch)
- [Debian omp-riscv64.patch (llvm-toolchain-18)](https://sources.debian.org/src/llvm-toolchain-18/1%3A18.1.8-20/debian/patches/omp-riscv64.patch)
- [Debian libomp package search](https://packages.debian.org/search?keywords=libomp&suite=sid&searchon=names)
- [Alpine openmp-dev riscv64](https://pkgs.alpinelinux.org/package/edge/community/riscv64/openmp-dev)
- [Alpine openmp-bitcode riscv64](https://pkgs.alpinelinux.org/package/edge/community/riscv64/openmp-bitcode)
- [Arch Linux RISC-V extra repo](https://archriscv.felixc.at/repo/extra/)
- [Arch Linux RISC-V core repo](https://archriscv.felixc.at/repo/core/)
- [libomp runtime CMakeLists.txt](https://raw.githubusercontent.com/llvm/llvm-project/main/openmp/runtime/CMakeLists.txt)
- [LLVM OpenMP support and FAQ](https://openmp.llvm.org/SupportAndFAQ.html)
- [LLVM buildbot builders](https://lab.llvm.org/buildbot/api/v2/builders)
- [arXiv 2408.11777, OpenMP CI/CD efforts](https://arxiv.org/abs/2408.11777)
- [PyPI openmp JSON (404)](https://pypi.org/pypi/openmp/json)
- [PyPI openmp simple index (404)](https://pypi.org/simple/openmp/)
- [RISE CT_01_015 OpenMP tracking page](https://lf-rise.atlassian.net/wiki/spaces/HOME/pages/8591194/CT_01_015+-+OpenMP)
- [llvm-project issue #87026](https://github.com/llvm/llvm-project/issues/87026)
- [llvm-project issue #99427](https://github.com/llvm/llvm-project/issues/99427)
- [llvm-project issue #166861](https://github.com/llvm/llvm-project/issues/166861)
- [llvm-project issue #132417](https://github.com/llvm/llvm-project/issues/132417)
