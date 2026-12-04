---
title: AOSP
parent: Project Reports
color: orange
dependencies:
  - name: LLVM
    relation: runtime-dependency
    criticality: critical
  - name: Soong
    relation: build-dependency
    criticality: critical
  - name: Bionic
    relation: runtime-dependency
    criticality: critical
  - name: ART
    relation: runtime-dependency
    criticality: critical
  - name: Linux kernel
    relation: runtime-dependency
    criticality: critical
  - name: musl
    relation: runtime-dependency
    criticality: optional
  - name: Rust
    relation: build-dependency
    criticality: critical
  - name: Go
    relation: build-dependency
    criticality: critical
  - name: Python
    relation: build-dependency
    criticality: critical
  - name: OpenJDK
    relation: build-dependency
    criticality: critical
  - name: Skia
    relation: runtime-dependency
    criticality: critical
  - name: Mesa
    relation: runtime-dependency
    criticality: optional
  - name: BoringSSL
    relation: runtime-dependency
    criticality: critical
  - name: zlib
    relation: runtime-dependency
    criticality: critical
  - name: Cuttlefish
    relation: test-dependency
    criticality: optional
  - name: crosvm
    relation: test-dependency
    criticality: optional
  - name: QEMU
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="aosp" %}

# AOSP

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for AOSP<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

AOSP (Android Open Source Project) is a repo-manifest source tree of roughly 1000 git repositories (per the manifest) hosted at [android.googlesource.com/platform/manifest](https://android.googlesource.com/platform/manifest). The build uses Soong and the repo/lunch/m workflow, with prebuilt clang, and the host build requires 64-bit x86 Linux ([host requirements](https://source.android.com/docs/setup/start/requirements)). Homepage: [source.android.com](https://source.android.com/).

Governance: Google owns and runs AOSP as a corporate-led project. No foundation hosts it, and the [source.android.com home page](https://source.android.com/) states no governance model or foundation membership (only that page was checked). Licensing is Apache 2.0 preferred, kernel patches GPLv2, and contributors need an ICLA or CCLA ([licenses](https://source.android.com/docs/setup/about/licenses)). AOSP uses per-directory OWNERS files; they were not enumerated.

Corporate parties on the RISC-V port:
- Google LLC: owner; RISE Premier Member ([RISE members](https://riseproject.dev/members/)). Elliott Hughes (Google) is listed in the RISC-V Android SIG ([RVG-142](https://jira.riscv.org/browse/RVG-142)).
- Alibaba (Damo / Cloud): coordinates upstream and maintenance of the RISC-V port with Google; Han Mao was SIG Chair 2023-24 per RVG-142, which is marked "Unresolved" and may be dated [NEEDS VERIFICATION].
- Qualcomm: collaboration with Google on RISC-V wearables ([Google Open Source Blog](https://opensource.googleblog.com/2023/10/android-and-risc-v-what-you-need-to-know.html)).
- PLCT Lab (ISCAS): began an Android 10 RISC-V port in 2020 (secondary sources only) [NEEDS VERIFICATION].

Community stance on new ports: officially positive. Google says it is "ready to allow experimentation and collaboration" and directs contributions to the [google/android-riscv64](https://github.com/google/android-riscv64) tracker and the [sig-android list](https://lists.riscv.org/g/sig-android). Patches go through AOSP Gerrit, not GitHub PRs; changes to external/ projects go upstream first. The tracker README states it is "solely for issue tracking/discussion/documentation purposes".

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2020 | PLCT Lab starts Android 10 RISC-V port (XuanTie 910) [NEEDS VERIFICATION] | [aosp-riscv org](https://github.com/aosp-riscv) |
| 2022-11 | Google announces it accepts RISC-V patches (per the Oct 2023 blog and The Register) | [Google blog](https://opensource.googleblog.com/2023/10/android-and-risc-v-what-you-need-to-know.html) |
| 2022-11-01 | platform/build f310841384 "HACK: disable most of the build for riscv64" merged (Colin Cross) | [commit](https://android.googlesource.com/platform/build/+/f310841384) |
| 2022-11-01 | platform/external/llvm 5a418bcd901b disables VNDK/LLNDK renderscript libs for riscv64 | [commit](https://android.googlesource.com/platform/external/llvm/+/5a418bcd901b) |
| 2022-11-14 | riscv64-linux-android platform sysroot 6a81379bb0d2 merged (author date 2022-10-27) | [commit](https://android.googlesource.com/toolchain/prebuilts/sysroot/platform/riscv64-linux-android/+/6a81379bb0d20df948e543b60eadd485d37b8fe6) |
| 2023-01-19 | platform/build 4dc7c85153 adds aosp_riscv64 to AndroidProducts; present by android-14.0.0_r1, absent at android-13.0.0_r1 | [commit](https://android.googlesource.com/platform/build/+/4dc7c85153) |
| 2023-07-11 | Virtualization module 01010afb25b1 "Fix st_blksize type for riscv64" | [commit](https://android.googlesource.com/platform/packages/modules/Virtualization/+/01010afb) |
| 2023-10-30 | Official Google announcement: basic AOSP builds and runs on Cuttlefish; ART backend in progress | [Google blog](https://opensource.googleblog.com/2023/10/android-and-risc-v-what-you-need-to-know.html) |
| 2024-03-12 | native_bridge_support fd7a13a45929 includes riscv64 stubs | [commit](https://android.googlesource.com/platform/frameworks/libs/native_bridge_support/+/fd7a13a45929272a3b0d954d67b9ad39259a9483) |
| 2024-04-30 | ACK commit 9cf3c3120558 "Remove ACK's support for riscv64" (committer date) | [commit](https://android.googlesource.com/kernel/common/+/9cf3c3120558c10b8ed7a1d735809713fc22f97b) |
| 2024-05-01 | The Register reports the removal merged on 1 May 2024 | [The Register](https://www.theregister.com/2024/05/01/riscv_support_android_pulled/) |
| 2025Q2 | README: Cuttlefish riscv64 runs ART and boots to home screen; NDK ABI provisional | [README](https://github.com/google/android-riscv64) |
| 2025-10-06 | Google (enh-google) states no prebuilt image; no suitable hardware known | [issue 168](https://github.com/google/android-riscv64/issues/168) |
| 2026-06-01 | Third-party claim of AOSP on Cuttlefish/crosvm on SpacemiT K3 hardware (single personal account) [NEEDS VERIFICATION] | [junsun.net](https://junsun.net/wordpress/2026/06/aosp-riscv-on-cuttlefish-on-spacemit-k3/) |
| 2026-10-20 | RISE releases Android 17 for SpacemiT K3 Pico-ITX and Alibaba A210 EVB (RP024, built by BayLibre) | [RISE post](https://riseproject.dev/2026/10/20/android-17-available-on-rva23-with-rise/) |
| 2026-12-01 | riseproject-dev/android_manifest last pushed | [repo](https://github.com/riseproject-dev/android_manifest) |

Discrepancy: two sources give 2024-04-30 (Gitiles committer date) and 2024-05-01 (The Register) for the kernel removal; the difference is consistent with a late-evening UTC merge and is not material. The first riscv64 commit in AOSP history was not determined: data not available.

Fully upstream? The core riscv64 code (Bionic, ART, musl, Soong, sysroot, Cuttlefish) is in AOSP main. The kernel side is not: ACK riscv64 was removed. RISE's Android 17 BSP lives in forks under riseproject-dev (soong, blueprint, zlib, kernel, webview, device trees), so it is not upstream.

## 3. Upstream Support Tier

Formal tier policy: none found. The [Google blog](https://opensource.googleblog.com/2023/10/android-and-risc-v-what-you-need-to-know.html) describes none. Google stated Android "will continue to support RISC-V" but is not ready to provide one supported image for all vendors ([The Register](https://www.theregister.com/2024/05/01/riscv_support_android_pulled/)).

Evidence: the README (2025Q2) describes Cuttlefish virtual devices as the working path; the NDK ABI is provisional (the 2023 plan to finalize it in 2023 was not met, a discrepancy between blog and README). No release-blocking status and no official binaries were found.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Official target | Yes (host is x86-64 Linux; [requirements](https://source.android.com/docs/setup/start/requirements)) | Data not available: not researched | Experimental: aosp_cf_riscv64_phone (Cuttlefish) |
| ACK / GKI kernel | kernel prebuilts present in manifest | kernel prebuilts present in manifest | Removed April 2024 ([commit](https://android.googlesource.com/kernel/common/+/9cf3c3120558c10b8ed7a1d735809713fc22f97b)); no riscv64 prebuilt seen in the read part of the manifest |
| NDK ABI | Data not available | Data not available | Provisional |
| Public CI | Data not available | Data not available | None found (see Section 7) |
| Official images | Data not available | Data not available | None ([issue 168](https://github.com/google/android-riscv64/issues/168)) |

## 4. Technical Architecture and RISC-V-Specific Subsystems

Evidence is from Gitiles directory listings and partial file reads on branch main (2026-12-04). File contents were mostly not read in full.

| Component | riscv64 status | ISA extensions | Quality |
|---|---|---|---|
| [Bionic string](https://android.googlesource.com/platform/bionic/+/refs/heads/main/libc/arch-riscv64/string/) | 15 .S files (memchr, memcmp, memcpy, memmove, memset, stpcpy, strcat, strchr, strcmp, strcpy, strlen, strncat, strncmp, strncpy, strnlen), SiFive copyright 2023 | memcpy.S uses RVV (vsetvli, vle8.v, vse8.v); strlen.S uses vle8ff.v | Hand-written assembly. Other files and non-V fallback not checked; no ifunc seen in the listing, so a CPU without V may not be handled [NEEDS VERIFICATION] |
| [Bionic syscall/thread glue](https://android.googlesource.com/platform/bionic/+/refs/heads/main/libc/arch-riscv64/bionic/) | __bionic_clone.S, _exit_with_stack_teardown.S, setjmp.S, syscall.S, vfork.S | Base | Full |
| Bionic libm | Only fenv-riscv64.c is riscv64-specific | Base | Scalar C (normal for bionic) |
| [ART runtime](https://android.googlesource.com/platform/art/+/refs/heads/main/runtime/arch/riscv64/) | 17 files incl. quick_entrypoints_riscv64.S (2048 lines), jni/native entrypoints, context, fault handler | Baseline rv64gcv_zba_zbb_zbs; detects V, Zba, Zbb | Full |
| [ART optimizing compiler](https://android.googlesource.com/platform/art/+/refs/heads/main/compiler/optimizing/) | code_generator_riscv64.cc (7222 lines), intrinsics_riscv64.cc (5924 lines), simplifier, nodes | Zba/Zbb/Zbs, C, V assembler | Full scalar with gaps: scratch-register spill/restore and ImplicitSuspendCheck are LOG(FATAL) cases; unimplemented intrinsic list in code_generator_riscv64.h |
| ART vector codegen | No code_generator_vector_riscv64 file; arm64 (NEON, SVE), arm_vixl, x86, x86_64 have one | - | Missing: no auto-vectorization on riscv64 |
| [ART assembler](https://android.googlesource.com/platform/art/+/refs/heads/main/compiler/utils/riscv64/) | assembler, JNI macro assembler, managed register, with tests | V, C, Zbs (issues 122, 126, 127 closed) | Full |
| [musl](https://android.googlesource.com/platform/external/musl/+/e5aa498451c85c74d924ba1d7b03a87a1774d1ed/arch/riscv64/) | Standard arch/riscv64 layout | Base | Full for its role |
| Kernel | ACK riscv64 removed 2024; branch common-android-mainline-riscv64 exists in kernel/manifest (ref not verified against the manifest) [NEEDS VERIFICATION]; kernel/common android-mainline still has arch/riscv/ (generic Linux tree) | - | Missing as a supported GKI |
| Build/toolchain | Soong rust/config/riscv64_device.go, clang riscv64 sysroot, Cuttlefish vsoc_riscv64 BoardConfig.mk | clang driver defaults rv64imafdc_zba_zbb_zbs ([issue 71](https://github.com/google/android-riscv64/issues/71)) | Present; contents not verified |

Comparison (amd64 / arm64 / riscv64): ART vector codegen exists on amd64 and arm64 and is missing on riscv64; ART scalar backend exists on all three. Hardware CFI is not available on riscv64 (issue 15 below). Data on other architecture-specific components (crypto, GC barriers beyond what is listed) was not researched.

## 5. Build System, Cross-Compilation, and Toolchain

Documented path (from the [Google blog](https://opensource.googleblog.com/2023/10/android-and-risc-v-what-you-need-to-know.html) and [README](https://github.com/google/android-riscv64)):
- `lunch aosp_cf_riscv64_phone-userdebug` (2023 blog) or `aosp_cf_riscv64_phone-trunk_staging-userdebug` (README, 2025Q2)
- `m -j`
- `launch_cvd -cpus=8 -memory_mb=8192` (blog)

Host: 64-bit x86 Linux with glibc 2.17 or later, at least 400 GB disk and 64 GB RAM ([requirements](https://source.android.com/docs/setup/start/requirements)). Native riscv64-host AOSP builds are not supported (not verified) [NEEDS VERIFICATION]. Toolchain: prebuilt clang under prebuilts/clang/host/linux-x86 and old gcc 4.8 glibc2.17 host prebuilts; version numbers are not given in the manifest. Why a minimum clang version is needed: data not available.

QEMU: the README says Cuttlefish needs QEMU 8.1 or newer, with 9.0 containing V-extension fixes and 9.2 improving V performance; boot to home screen takes about 10 minutes. The prebuilt QEMU update to 9.2 is open ([issue 151](https://github.com/google/android-riscv64/issues/151)).

RISE build for real boards: lunch target `aosp_k3_pico_itx-trunk_staging-userdebug`; manifest in [android_manifest](https://github.com/riseproject-dev/android_manifest) (branch android-17), with forks of soong, blueprint, zlib, kernel, drm_hwcomposer, minigbm and webview, and Mesa from riseproject-dev/mesa branch android-17-imagination.

Known build issues: [issue 166](https://github.com/google/android-riscv64/issues/166) (missing CPU variant LD flags in Rust link flags, closed 2025-09-05). CMake riscv64 Android support landed in CMake 4.1.0 ([issue 152](https://github.com/google/android-riscv64/issues/152)). No Dockerfile or cmake/configure flags exist (AOSP uses repo and Soong).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | riscv64 status |
|---|---|
| Boot to home screen on Cuttlefish | Works (README 2025Q2) |
| ART JIT and AOT | Both work and "should pass all tests" ([issue 155](https://github.com/google/android-riscv64/issues/155), 2024-12-20) |
| ART auto-vectorization | Missing; vector regalloc not implemented ([issue 167](https://github.com/google/android-riscv64/issues/167)) |
| ART intrinsics | Partial ([issue 141](https://github.com/google/android-riscv64/issues/141)); String, System.arraycopy done (issues 128, 120) |
| NDK | Provisional ABI |
| simpleperf | Initial support (issue 149 closed 2024-10-15); PMU selection open (issue 97) |
| Hardware CFI (Zicfilp/Zicfiss) | Not available; kernel patches v8 unmerged as of Nov 2024 ([issue 15](https://github.com/google/android-riscv64/issues/15)) |
| GKI kernel | Discontinued |
| Real hardware image | None official; Google knows of no suitable hardware ([issue 168](https://github.com/google/android-riscv64/issues/168)); RISE developer release exists for K3 and A210 |
| Graphics on Cuttlefish | Open issues 143, 144, 145 (swiftshader color shift, drm_virgl, gfxstream QEMU build) |

Functional gaps: no supported kernel, no official image, provisional NDK ABI. Performance gaps: no ART vectorization, and Android plans to require V and vector crypto (Zvkng_Zvbc_Zvbb_Zvks per [issue 71](https://github.com/google/android-riscv64/issues/71)), which is why boards such as the BPI-F3 do not qualify. Performance deltas in numbers: data not available; no benchmark data was found. Security hardening: CFI missing, issue 15. NaN and floating-point semantics: data not available.

## 7. CI/CD Infrastructure

No public riscv64 CI was found. Checked: the [platform/manifest page](https://android.googlesource.com/platform/manifest) (no CI references, partial ref list), the [CI dashboard page](https://source.android.com/docs/setup/contribute/dashboard) (names no riscv64 target; says ci.android.com no longer generates new builds for aosp-main), and the [Google blog](https://opensource.googleblog.com/2023/10/android-and-risc-v-what-you-need-to-know.html) (says canary builds on public CI "soon", never confirmed). The ci.android.com branch listing was not accessible and the [aosp-master-ndk grid](https://ci.android.com/builds/branches/aosp-master-ndk/grid) rendered no targets (JavaScript), so a riscv64 target there is not fully ruled out. A report that tests were not run in CI as of 2023Q4 is not verified [NEEDS VERIFICATION].

RISE-owned hardware CI: [developer-cloud boards/zhihe-a210](https://github.com/riseproject-dev/developer-cloud) documents Android 17 nightly hardware CI on A210 bench units (Labgrid pool a210-aosp, aosp_strategy.py with fastboot flashing, pytest test_aosp_boot.py), at "Stage 1 (Isolated Bring-up Bench)". The [RISE post](https://riseproject.dev/2026/10/20/android-17-available-on-rva23-with-rise/) says RP024 phase 2 automates build, hardware testing and release, starting on A210 in the RISE Board Farm with K3 added later. No RISE GitHub/GitLab runner use for AOSP builds was found.

| | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Public upstream CI | Data not available | Data not available | None found |
| Hardware CI | Data not available | Data not available | RISE Labgrid on A210 (Stage 1) |

## 8. Distribution and Release Status

- Official riscv64 binaries or images: none ([issue 168](https://github.com/google/android-riscv64/issues/168)).
- RISE: "RISE Android 17 v1.0" GitHub release with images for K3 Pico-ITX and A210 EVB, pinned manifests and flashing tools, described as "an open source developer release, not a production-ready or certified Android build" ([RISE post](https://riseproject.dev/2026/10/20/android-17-available-on-rva23-with-rise/)). The release URL was not captured; the stated release provider in the grade is none because it is not an upstream release.
- PyPI: the only "aosp" package is an unrelated pure-Python wrapper ([aosp 0.1.2](https://pypi.org/pypi/aosp/json), py3-none-any); no riscv64 wheels; the RISE wheel builder has none.
- Ubuntu 26.04 (resolute): the "aosp" name search lists only doclava-aosp, libjsilver-aosp-java, libnist-sip-aosp-java and librappor-aosp-java (arch all; the last result page was not checked). No aosp package. Arch Linux riscv: no aosp package listed.
- npm, Maven, OCI: data not available.

To get a working system a user must build from source for Cuttlefish with QEMU 8.1 or newer (9.2 recommended), or use the RISE developer images on K3 or A210 boards.

## 9. Dependencies

Colors are existing report colors from this repository, not re-researched. AOSP builds its own copies from external/ with Soong; Ubuntu packages (suite resolute riscv64, checked 2026-12-04 against the ports archive index) matter only for host/dev use. Per-phase build/test/release split was not researched; see each linked report.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| LLVM | runtime-dependency, critical | See [report](llvm.md) (yellow); Ubuntu clang/llvm/lld 1:21.1.6-71 | See report | See report | AOSP uses its own prebuilt clang; its riscv64 support was not verified |
| Soong | build-dependency, critical | Built by AOSP itself in Go; riscv64 host not verified; riseproject-dev forks android_build_soong | Data not available | Not packaged | No report; not graded |
| Bionic | runtime-dependency, critical | See [report](bionic.md) (orange); riscv64 code present, see Section 4 | See report | AOSP-internal | Google, SiFive-authored string routines |
| ART | runtime-dependency, critical | See [report](art.md) (blue); full scalar backend | See report | AOSP-internal | Google; issues 141, 147, 148, 165, 167 open |
| Linux kernel | runtime-dependency, critical | ACK riscv64 removed 2024; RISE forks android_kernel_common (android-mainline-spacemit, android-mainline-alibaba) | Data not available | None upstream | See [linux report](linux-kernel.md) if present; not checked |
| musl | runtime-dependency, optional | arch/riscv64 present in external/musl | Data not available | AOSP-internal | Upstream musl |
| Rust | build-dependency, critical | See [report](rust.md) (yellow); Ubuntu rustc 1.93.1ubuntu1 | See report | See report | Soong rust/config/riscv64_device.go present |
| Go | build-dependency, critical | See [report](go.md) (green); Ubuntu golang-go 2:1.26~1 | See report | See report | prebuilts/go not in read part of manifest |
| Python | build-dependency, critical | See [report](python.md) (blue); Ubuntu python3 3.14.3-0ubuntu2 | See report | See report | - |
| OpenJDK | build-dependency, critical | See [report](openjdk.md) (yellow); Ubuntu openjdk-21-jdk and openjdk-25-jdk | See report | See report | - |
| Skia | runtime-dependency, critical | See [report](skia.md) (yellow); no Ubuntu package | See report | See report | - |
| Mesa | runtime-dependency, optional | Ubuntu mesa-vulkan-drivers 26.0.3-1ubuntu1; RISE uses riseproject-dev/mesa android-17-imagination for PowerVR | Data not available | Data not available | Imagination collaboration signal |
| BoringSSL | runtime-dependency, critical | See [report](boringssl.md) (yellow); no Ubuntu package | See report | See report | RISE expects future RFPs for BoringSSL |
| zlib | runtime-dependency, critical | See [report](zlib.md) (blue); Ubuntu zlib1g-dev | See report | See report | RISE fork android_external_zlib |
| Cuttlefish | test-dependency, optional | vsoc_riscv64 BoardConfig present; target aosp_cf_riscv64_phone boots to home screen | No automated results seen | None | Issues 143, 144, 150, 158, 159, 163 open |
| crosvm | test-dependency, optional | See [report](crosvm.md) (no color); a third party claims riscv64 crosvm on K3 hardware [NEEDS VERIFICATION] | Data not available | Data not available | - |
| QEMU | test-dependency, optional | See [report](qemu.md) (yellow); Ubuntu qemu 1:10.2.1+ds-1ubuntu3 | Used to run Cuttlefish | Prebuilt QEMU in AOSP lags (issue 151) | Needs 8.1+, 9.2 recommended |

Deep dive on weakest links: Bionic (orange) underpins ART (blue); the Android Virtualization Framework is red in its report and AOSP hosts the Virtualization module; Kotlin (orange), libjpeg-turbo (orange), gRPC (orange) and SwiftShader (orange) are indirect dependencies with the weakest existing grades. Most other external/ libraries (zstd, LZ4, xz, brotli, libpng, FreeType, HarfBuzz, ICU, SQLite, libffi) exist in Ubuntu 26.04 riscv64; Skia, ANGLE, SwiftShader, BoringSSL, perfetto and Soong have no Ubuntu package. Ubuntu package presence does not show that AOSP's bundled copies are riscv64-optimized. Unread: the last part of the manifest (prebuilts for clang, rust, go, python, jdk).

## 11. Known Bugs and Active Issues

Source: [google/android-riscv64 issues](https://github.com/google/android-riscv64/issues). 164 issues over 7 pages; only pages 1 and 2 (50 issues) were read, so this table is partial. The repo header showed about 60 open issues and 1 open PR (the PR was not identified).

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [167](https://github.com/google/android-riscv64/issues/167) | Support vector regalloc for RISC-V backend in ART | Open | Performance | Assigned to GreenSeal; ART tree-of-trunk partly not public |
| 165 | ART: revisit intrinsics to use V and B | Open | Performance | enh-google, 2025-05-29 |
| 161 | ART: implement custom __memcmp16? | Open | Performance | 2025-03-12 |
| 153 | MethodHandleInvokeExact intrinsic | Open | Functional | 2024-12-09 |
| 148, 147 | ART: Zbs optimizations; BitstringTypeCheck | Open | Performance / functional | 2024 |
| [141](https://github.com/google/android-riscv64/issues/141) | ART: unimplemented intrinsics | Open | Functional | See UNIMPLEMENTED_INTRINSIC_LIST_RISCV64 |
| [151](https://github.com/google/android-riscv64/issues/151) | Update qemu prebuilt to 9.2 | Open | Test infrastructure | Faster V, Zfa, Zicfilp/Zicfiss |
| [71](https://github.com/google/android-riscv64/issues/71) | Add V and vector crypto to clang defaults | Open | Performance | Blocked on V being on and working in Cuttlefish |
| [15](https://github.com/google/android-riscv64/issues/15) | Hardware CFI (landing pads) | Open | Security | Kernel patches v8 unmerged (Nov 2024); LLVM side unfinished |
| 53 | kernel: crypto optimization | Open | Performance | samitolvanen |
| 5 | sys_ptrace_test: instruction writing more than 64 bits | Open | Test | 2023-01-30 |
| 21 | lldb works well enough for Studio? | Open | Tooling | |
| 97 | PMUs to support in simpleperf | Open | Tooling | |
| 143, 144, 145 | Cuttlefish gpu_mode swiftshader color shift; drm_virgl broken; gfxstream QEMU build | Open | Graphics | All 2024-04-16 |
| 150, 158, 159, 163 | Cuttlefish launch and connection failures (WebRTC, cvd start, GCP crash) | Open | Usability | User reports, root cause not read |
| [168](https://github.com/google/android-riscv64/issues/168) | Prebuilt image for RISC-V | Closed 2025-10-06 | - | No image planned |
| 116 | Fail to boot riscv64 cuttlefish | Closed 2024-11-12 | Bug | |
| 124 | sockaddrToInetAddress condition incorrect | Closed 2024-06-26 | Correctness | 36 comments, content not read |
| [152](https://github.com/google/android-riscv64/issues/152) | cmake: add riscv64 android | Closed 2026-08-24 | - | Landed in CMake 4.1.0 |

Correctness bugs: issue 124 is the only closed correctness item identified; no open correctness bug was confirmed among the pages read. Pages 3-7, the Gerrit queue and the AOSP issue tracker were not read. Also open per the ART-only inspection: scratch-register spill/restore and ImplicitSuspendCheck are fatal-unimplemented paths in code_generator_riscv64.cc [NEEDS VERIFICATION, single-source file read].

## 12. Objections and Upstream Blockers

- Hardware: Google states current boards lack the extensions Android plans to require ([issue 168](https://github.com/google/android-riscv64/issues/168)) and knows of no hardware with decent performance and functionality.
- Kernel: Google removed riscv64 from ACK ([commit](https://android.googlesource.com/kernel/common/+/9cf3c3120558c10b8ed7a1d735809713fc22f97b)) and said it is not ready to provide one supported image for all vendors ([The Register](https://www.theregister.com/2024/05/01/riscv_support_android_pulled/)). Whether this was reversed was not determined.
- Technical: no landing-pad CFI in LLVM or kernel; NDK ABI still provisional; ART vector work blocked on design coordination and a partly private tree ([issue 167](https://github.com/google/android-riscv64/issues/167)); Zicbom not exposed to userspace on some cores ([issue 151](https://github.com/google/android-riscv64/issues/151)).
- Organizational: the RISE post names Bionic, BoringSSL, ART, V8, Chrome and multimedia libraries as future RFP targets, which implies this work is not yet funded.
- Acceptance probability: upstream accepts patches (Google statement, Oct 2023). A numeric probability is not supportable from the evidence.

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** none

Justification: Orange (no upstream CI evidence, no release, no distro floor). AOSP carries extensive riscv64 code (ART backend, Bionic, Cuttlefish [aosp_cf_riscv64_phone](https://github.com/google/android-riscv64) boots to home screen per the 2025Q2 README), but no public riscv64 CI target was found (the [CI dashboard](https://source.android.com/docs/setup/contribute/dashboard) names none, and ci.android.com target lists were not inspectable, so this is not fully ruled out) and no prebuilt images exist ([issue 168](https://github.com/google/android-riscv64/issues/168): Google knows of no suitable hardware). No distro packages AOSP, so the distribution floor cannot apply. Not red, because Google states it still supports RISC-V and the port builds and boots, although the kernel side is a negative signal: [ACK commit 9cf3c3120558](https://android.googlesource.com/kernel/common/+/9cf3c3120558c10b8ed7a1d735809713fc22f97b) removed riscv64 GKI in April 2024 and the NDK ABI is still provisional. Confidence medium: no prior report exists for AOSP, and ci.android.com could not be spot-checked (branch listing not accessible).

Pending work that could change the grade: RISE involvement is substantial. [riseproject-dev/android_manifest](https://github.com/riseproject-dev/android_manifest) ("RISE Android 17 BSP", pushed 2026-12-01) targets SpacemiT K3 Pico-ITX and Alibaba A210 EVB with forks of soong, kernel, webview and device trees, and [developer-cloud](https://github.com/riseproject-dev/developer-cloud) runs Android 17 nightly hardware CI (Labgrid a210-aosp pool, Stage 1 bench) on A210 boards. That is RISE-owned CI and source BSP, not upstream CI or a published release, so it does not change the grade now; upstreaming that CI or publishing images could raise it to yellow or blue. Google is a RISE Premier Member; Alibaba coordinates the RISC-V port with Google. Open upstream work: ART vector regalloc ([#167](https://github.com/google/android-riscv64/issues/167)), V/vector-crypto clang defaults (#71), Zicfilp CFI (#15), QEMU 9.2 prebuilt (#151), unimplemented intrinsics (#141). Tracker issue pages 3-7, the Gerrit review queue and the sig-android archive were not read.

## 14. Investment Analysis

Already done or funded by RISE (not sized below): RP024 funded Android 17 bring-up on K3 and A210, engineered by BayLibre, with images, manifests and flashing tools ([RISE post](https://riseproject.dev/2026/10/20/android-17-available-on-rva23-with-rise/)); A210 nightly hardware CI at Stage 1 ([developer-cloud](https://github.com/riseproject-dev/developer-cloud)); RP024 phase 2 covers CI automation. Effort figures below are planning estimates by the author, not derived from the research findings [NEEDS VERIFICATION].

### 14.1 Functional Enablement

- Upstream the RISE BSP forks (soong, blueprint, zlib, webview, kernel and device trees) so a stock AOSP checkout builds for RVA23 boards.
- Kernel: ACK riscv64 support was removed; a supported GKI-like kernel for RVA23 is a gating item and requires Google agreement. Whether Google would accept it is not stated in the sources.
- Fill ART gaps: unimplemented intrinsics (#141), BitstringTypeCheck (#147), MethodHandleInvokeExact (#153), scratch-register handling.

### 14.2 Performance Optimization

- ART vector register allocation and auto-vectorization (#167); an individual contributor has a design proposal.
- Revisit ART intrinsics with V and B (#165), custom __memcmp16 (#161), Zbs optimizations (#148).
- Make V and vector crypto default in the clang driver (#71) and verify Bionic string routines have non-V fallbacks.
- Measured baselines do not exist: no benchmark data was found, so the first task is measuring.

### 14.3 CI/CD Infrastructure

- Extend the RISE A210 hardware CI (K3 next) and publish results; pursue a public riscv64 target on Google's CI or ci.android.com.
- Update the AOSP prebuilt QEMU to 9.2 (#151).

### 14.4 Ecosystem Enablement

- RISE names Bionic, BoringSSL, ART, V8, Chrome and multimedia libraries as future RFP candidates. App and NDK ecosystem coverage was not researched: data not available.
- Hardware CFI (Zicfilp) needs LLVM, kernel and Bionic work (#15).

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Upstream RISE BSP forks (soong, blueprint, zlib, webview) | 12-24 | RISE / BayLibre with Google | High |
| Functional | Supported riscv64 kernel for Android (post-ACK removal) | 24-52 | Google and kernel vendors | Critical |
| Functional | Remaining ART intrinsics and codegen gaps | 8-16 | ART contributors | Medium |
| Performance | ART vector regalloc and autovectorization | 26-52 | Google ART with contributors | High |
| Performance | V/vector-crypto clang defaults, Bionic V fallbacks | 4-8 | Google / SiFive | Medium |
| CI/CD | Public riscv64 CI target and A210/K3 hardware CI publication | 8-16 | RISE / Google | High |
| CI/CD | QEMU 9.2 prebuilt | 1-2 | Google | Low |
| Security | Zicfilp landing-pad CFI (LLVM, kernel, Bionic) | 26-40 | Google, MediaTek | Medium |
| Ecosystem | RFPs for Bionic, BoringSSL, ART, V8, Chrome, multimedia | Data not available | RISE | Medium |

## 15. References

- [AOSP platform/manifest](https://android.googlesource.com/platform/manifest)
- [AOSP home](https://source.android.com/)
- [AOSP host requirements](https://source.android.com/docs/setup/start/requirements)
- [AOSP licenses](https://source.android.com/docs/setup/about/licenses)
- [AOSP CI dashboard](https://source.android.com/docs/setup/contribute/dashboard)
- [ci.android.com aosp-master-ndk grid](https://ci.android.com/builds/branches/aosp-master-ndk/grid)
- [Google Open Source Blog, Android and RISC-V (2023-10-30)](https://opensource.googleblog.com/2023/10/android-and-risc-v-what-you-need-to-know.html)
- [google/android-riscv64 tracker](https://github.com/google/android-riscv64)
- [Issue 15](https://github.com/google/android-riscv64/issues/15), [71](https://github.com/google/android-riscv64/issues/71), [141](https://github.com/google/android-riscv64/issues/141), [151](https://github.com/google/android-riscv64/issues/151), [152](https://github.com/google/android-riscv64/issues/152), [155](https://github.com/google/android-riscv64/issues/155), [166](https://github.com/google/android-riscv64/issues/166), [167](https://github.com/google/android-riscv64/issues/167), [168](https://github.com/google/android-riscv64/issues/168)
- [sig-android mailing list](https://lists.riscv.org/g/sig-android)
- [RVG-142 RISC-V Android SIG](https://jira.riscv.org/browse/RVG-142)
- [platform/build f310841384](https://android.googlesource.com/platform/build/+/f310841384)
- [platform/build 4dc7c85153](https://android.googlesource.com/platform/build/+/4dc7c85153)
- [platform/external/llvm 5a418bcd901b](https://android.googlesource.com/platform/external/llvm/+/5a418bcd901b)
- [riscv64 sysroot 6a81379bb0d2](https://android.googlesource.com/toolchain/prebuilts/sysroot/platform/riscv64-linux-android/+/6a81379bb0d20df948e543b60eadd485d37b8fe6)
- [Virtualization 01010afb](https://android.googlesource.com/platform/packages/modules/Virtualization/+/01010afb)
- [native_bridge_support fd7a13a45929](https://android.googlesource.com/platform/frameworks/libs/native_bridge_support/+/fd7a13a45929272a3b0d954d67b9ad39259a9483)
- [ACK commit 9cf3c3120558](https://android.googlesource.com/kernel/common/+/9cf3c3120558c10b8ed7a1d735809713fc22f97b)
- [Bionic arch-riscv64 string](https://android.googlesource.com/platform/bionic/+/refs/heads/main/libc/arch-riscv64/string/)
- [Bionic arch-riscv64 glue](https://android.googlesource.com/platform/bionic/+/refs/heads/main/libc/arch-riscv64/bionic/)
- [ART runtime arch riscv64](https://android.googlesource.com/platform/art/+/refs/heads/main/runtime/arch/riscv64/)
- [ART compiler optimizing](https://android.googlesource.com/platform/art/+/refs/heads/main/compiler/optimizing/)
- [ART compiler utils riscv64](https://android.googlesource.com/platform/art/+/refs/heads/main/compiler/utils/riscv64/)
- [musl arch riscv64](https://android.googlesource.com/platform/external/musl/+/e5aa498451c85c74d924ba1d7b03a87a1774d1ed/arch/riscv64/)
- [The Register, 2024-05-01](https://www.theregister.com/2024/05/01/riscv_support_android_pulled/)
- [CNX Software, 2024-05-06](https://www.cnx-software.com/2024/05/06/android-no-longer-supports-risc-v/)
- [Hackster.io](https://hackster.io/news/google-removes-risc-v-support-from-the-android-common-kernel-but-denies-abandoning-the-isa-c4ccab33a929)
- [junsun.net, AOSP-RISCV on Cuttlefish on SpacemiT K3](https://junsun.net/wordpress/2026/06/aosp-riscv-on-cuttlefish-on-spacemit-k3/)
- [PLCT aosp-riscv](https://github.com/aosp-riscv)
- [RISE members](https://riseproject.dev/members/)
- [RISE: Android 17 Available on RVA23 with RISE (2026-10-20)](https://riseproject.dev/2026/10/20/android-17-available-on-rva23-with-rise/)
- [RISE community webinar post (2026-11-18)](https://riseproject.dev/2026/11/18/join-our-community-webinar-on-thursday-december-10/)
- [riseproject-dev/android_manifest](https://github.com/riseproject-dev/android_manifest)
- [riseproject-dev/android_device_rise](https://github.com/riseproject-dev/android_device_rise)
- [riseproject-dev/developer-cloud](https://github.com/riseproject-dev/developer-cloud)
- [PyPI aosp](https://pypi.org/pypi/aosp/json)
- [Ubuntu package search, aosp](https://packages.ubuntu.com/search?keywords=aosp&suite=resolute&searchon=names&section=all)
- [Arch Linux RISC-V packages](https://archriscv.felixc.at/)
