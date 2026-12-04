---
title: chipStar
parent: Project Reports
color: blue
dependencies:
  - name: LLVM
    relation: build-dependency
    criticality: critical
  - name: PoCL
    relation: runtime-dependency
    criticality: critical
  - name: OpenCL
    relation: runtime-dependency
    criticality: critical
  - name: SPIRV-LLVM-Translator
    relation: build-dependency
    criticality: optional
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: Ninja
    relation: build-dependency
    criticality: optional
  - name: SPIRV-Tools
    relation: runtime-dependency
    criticality: optional
  - name: SPIRV-Headers
    relation: build-dependency
    criticality: optional
  - name: Boost
    relation: test-dependency
    criticality: optional
  - name: Level Zero
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="chipstar" %}

# chipStar

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** blue<br/>
**Scope:** RISC-V (riscv64/linux) support status for chipStar<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

chipStar is a HIP/CUDA runtime and compiler toolchain that compiles HIP/CUDA source to SPIR-V and runs it through an OpenCL or Level Zero driver ([repository](https://github.com/CHIP-SPV/chipStar), [homepage](https://chip-spv.github.io/chipStar/)). It requires clang/LLVM 21, 22 or 23 (cmake/LLVMCheck.cmake rejects clang older than 21.0.0), uses an LLVM pass plugin (llvm_passes/), and produces SPIR-V either with the in-tree LLVM SPIR-V backend (CHIP_LLVM_USE_INTERGRATED_SPIRV, auto-detected for LLVM >= 22) or with the llvm-spirv translator (CHIP-SPV fork of SPIRV-LLVM-Translator). Backends are OpenCL, Level Zero (optional) and an optional native Vulkan backend (needs LLVM 24+). There is no JIT engine, SIMD library, crypto, compression or allocator dependency; the only JIT is the OpenCL driver compiling SPIR-V at runtime.

Governance: no foundation, MAINTAINERS, OWNERS, CODEOWNERS, GOVERNANCE.md, PLATFORMS.md or SUPPORT.md exists in the repository, and the homepage states no governance model, sponsors or license. The LICENSE file is MIT-style with copyright "2020-2024 Tampere University, Parform Oy (Parmance), Pagan Lc, Georgia Tech, Argonne National Laboratory, Intel Corporation". From a full-history clone (4663 commits, HEAD 9b4b0241, 2026-12-04): Paulius Velesko has about 3925 commits across three email addresses (421 under @intel.com, others pglc.io and gmail), Henry Linjamaki about 249, Michal Babej about 155, Colleen Bertoni (Argonne) about 91, Pekka Jaaskelainen about 69. Since 2025-12-01 Velesko has 1375 commits and Bertoni 84. Velesko is the dominant active maintainer; the @pglc.io address suggests he is no longer Intel-affiliated, but this is inferred from email domains only [NEEDS VERIFICATION]. chipStar is not a [RISE member](https://riseproject.dev/members/).

Community stance on new ports: no stated policy. The README says only "If there is a library that you need that is not yet supported, please open an issue". In practice, platforms are added by core maintainers as workarounds, README sections and CI lanes. Response to external port requests is not evidenced (Data not available: issue and PR discussions) [NEEDS VERIFICATION].

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2022-05-14 | Earliest commit mentioning "RISCV" is a README listing of LLVM target names (not a port) | git log, commit e5d4732a |
| 2024-03-28 | First real RISC-V commit 0777a7b7 (Michal Babej): PowerVR OpenCL name-mangling workaround and README section "Building on RISC-V + PowerVR" (StarFive VisionFive 2) | git log; [PR #828](https://github.com/CHIP-SPV/chipStar/pull/828) |
| 2024-05-12 | PR #828 merged (per git history) | git log |
| 2024-09-04 | PR #919 "Add riscv" (branch add-riscv-runner) opened; closed unmerged 2026-04-30 | [PR #919](https://github.com/CHIP-SPV/chipStar/pull/919) |
| 2024-09-16 | Commits "exclude fp16 samples on riscv" (6ce719b2) and "exclude hipDeviceLink for riscv" (a4eb2c15) by Velesko | git log |
| 2024-09-16 | Issue #922 PowerVR OpenCL "InvalidBuiltinSetName" (OpenCL.DebugInfo.100); closed 2025-03-20, workaround: remove -gdwarf-4 | [#922](https://github.com/CHIP-SPV/chipStar/issues/922) |
| 2024-09-18 | Issue #927 "RISC-V Missing intrinsics for fp16" opened, still open | [#927](https://github.com/CHIP-SPV/chipStar/issues/927) |
| 2026-10-01 to 2026-10-03 | known_failures.yaml gains k3/meatloaf/salami sections (#1749, #1729, #1725) | [#1749](https://github.com/CHIP-SPV/chipStar/pull/1749), [#1729](https://github.com/CHIP-SPV/chipStar/issues/1729) |
| 2026-10-14 | PR #1937 merged: native riscv64 CI lane on SpacemiT K3 with PoCL and LLVM 23 | [PR #1937](https://github.com/CHIP-SPV/chipStar/pull/1937) |
| 2026-10-14 | Issues #1952, #1959, #1963, #1958 opened; PR #1953 (draft) and PR #1964 (memmove fix, closed #1958) | [#1952](https://github.com/CHIP-SPV/chipStar/issues/1952), [#1964](https://github.com/CHIP-SPV/chipStar/pull/1964) |
| 2026-10-30 | riscv CI workflow last modified (commit 3ac9b46c) | git log |
| 2026-12-04 | Latest release tag remains v1.3.0 (May 2026); no riscv64 changes from 2026-10-14 released | [releases](https://github.com/CHIP-SPV/chipStar/releases) |

Discrepancy: the 2026-10-14 merge commit for PR #1937 is given as 722cfb1 on the PR page and as 6cf3abfdfc in commit search; 722cfb16c7 is a separate commit ("known_failures: exclude cuda-FDTD3d on k3"). PR #1749 is shown as merged 2026-10-14 on the PR page but as closed 2026-10-03 elsewhere (commit f8185849b7 is dated 2026-10-03). Not verified: which date is correct [NEEDS VERIFICATION].

Key contributors: Michal Babej (Parmance/Intel) for the initial PowerVR work; Paulius Velesko for the 2024 excludes and the 2026 K3 CI. The 1.2 release notes list "RISC-V (Starfive Visionfive 2 SBC Debian, experimental)" as a tested platform. Fully upstream: yes, all RISC-V work is in the main repository; there is no out-of-tree fork or patch set for chipStar itself, but a hand-applied LLVM patch used on the K3 runner (see section 11) is not upstream in LLVM.

## 3. Upstream Support Tier

No formal tier policy exists (no PLATFORMS.md or SUPPORT.md). The only signals are the release notes "Tested Platforms" list and the CI workflows. Workflows cover x86 Intel, x86 PoCL, ARM64 Mali, AMD rusticl, macOS (PoCL and Vulkan), Vulkan, and RISC-V PoCL.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Formal tier | None stated | None stated | None stated |
| CI workflow | unit-tests-x86-intel, unit-tests-x86-pocl | unit-tests-arm64-mali (also macOS PoCL/Vulkan on Apple silicon runners) | unit-tests-riscv-pocl |
| Runner | Self-hosted Linux X64, intel-dgpu, rusticl | Self-hosted ARM64 Linux and macOS | Self-hosted SpacemiT K3 (native) |
| Release-blocking | Not stated | Not stated | Not stated; runs on non-draft PRs |
| Official binaries | Docker images (x86 only, ubuntu:22.04 base) | None found | None found |
| Cross-build recipe | n/a | scripts/cross-aarch64/ (6 files) | None |

Source: [workflows directory](https://github.com/CHIP-SPV/chipStar/tree/main/.github/workflows), [riscv workflow](https://github.com/CHIP-SPV/chipStar/blob/main/.github/workflows/unit-tests-riscv-pocl.yml). Whether the riscv check is a required status check is not visible from the files (Data not available: branch protection settings).

## 4. Technical Architecture and RISC-V-Specific Subsystems

A search of the full tree found no architecture-specific source for any CPU architecture. There is no arch/riscv directory, no .S or assembly files, no `__riscv` or `riscv64` guard in any .cpp/.hh/.h under src/, include/ or host_math_funcs/, no RVV (vfloat*) intrinsics and no Zba/Zbb/Zv* use. Code search for "rvv" hit only false positives (substring of "SPIRV Validate"). The only arch-related guards are in CMake and a sample (`samples/cuda_samples/0_Simple/simpleStreams/simpleStreams.cu` guards on `__arm__`/`__aarch64__`).

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Host runtime and compiler passes | Arch-neutral C++/LLVM | Arch-neutral | Arch-neutral; builds and runs natively on K3 |
| JIT | None (OpenCL driver compiles SPIR-V) | None | None |
| SIMD / vector code | None | None | None (no RVV) |
| Assembly | None | None | None |
| Host math references (host_math_funcs/) | Portable C | Portable C | Portable C; see #2032 (quad long double NaN issue in test reference) |
| fp16 intrinsics (samples) | Tested | Tested | Missing; samples skipped ([#927](https://github.com/CHIP-SPV/chipStar/issues/927)) |
| hipDeviceLink sample | Built | Built | Skipped (samples/CMakeLists.txt:148) |
| Device execution | OpenCL/Level Zero GPU or PoCL CPU | OpenCL (Mali, PoCL) | PoCL on CPU (K3); PowerVR OpenCL on VisionFive 2 (experimental) |

Quality rating: riscv64 is at parity with x86 and arm64 in source (zero arch-specific code on all three); gaps are in build/test coverage. ISA extensions: the K3 is rv64gcv (8x X100); no extension is used explicitly by chipStar. Device-side vector code runs through PoCL's own LLVM CPU compilation, so any RVV use is PoCL's, not chipStar's (Not verified: RVV use in PoCL).

## 5. Build System, Cross-Compilation, and Toolchain

Architecture detection (CMakeLists.txt lines 26-31) uses the host `uname -m` into DETECTED_ARCHITECTURE. Nothing reads CMAKE_SYSTEM_PROCESSOR or a toolchain file, so riscv64 builds are native only. No riscv64 toolchain file, Dockerfile or QEMU usage exists (grep of README, docs, docker, CMake, workflows). The repository has an aarch64 cross-build under scripts/cross-aarch64/ but nothing equivalent for riscv64. No official riscv64 documentation exists beyond the README PowerVR section.

Toolchain: CMake >= 3.20; clang/LLVM 21, 22 or 23 (riscv64 CI uses LLVM 23, install at /home/bianbu/install/llvm-23). Translator path requires a SPIRV-LLVM-Translator branch matching the LLVM major (llvm_release_210 for 21, llvm_release_220 for 22). On LLVM >= 23 the offload triple is spirv64v1.3-unknown-chipstar and the new offload driver is on. PoCL from apt lacks SPIR-V support, so PoCL must be built from source ([Getting_Started.md](https://github.com/CHIP-SPV/chipStar/blob/main/docs/Getting_Started.md)). chipStar patches for LLVM live in llvm-patches/llvm-N/, applied via scripts/configure_llvm.sh. No GCC minimum is stated.

Generic build (README, no riscv variant):

    git clone https://github.com/CHIP-SPV/chipStar.git && cd chipStar && git submodule update --init --recursive
    mkdir build && cd build
    cmake .. -DLLVM_CONFIG_BIN=/path/to/llvm-config -DCMAKE_INSTALL_PREFIX=/path/to/install
    make all build_tests install -j8

riscv64 CI recipe (from [unit-tests-riscv-pocl.yml](https://github.com/CHIP-SPV/chipStar/blob/main/.github/workflows/unit-tests-riscv-pocl.yml)), native lane, B=$BUILD_ROOT/native:

    cmake -S . -B $B -G Ninja -DCMAKE_BUILD_TYPE=Release \
      -DCMAKE_C_COMPILER_LAUNCHER=ccache -DCMAKE_CXX_COMPILER_LAUNCHER=ccache \
      -DCMAKE_LINK_DEPENDS_NO_SHARED=ON \
      -DCHIP_LLVM_USE_INTERGRATED_SPIRV=ON \
      -DCHIP_ATOMICS_CACHE_BYPASS_WORKAROUND=ON \
      -DLLVM_CONFIG_BIN=$LLVM_DIR/bin/llvm-config \
      -DOpenCL_LIBRARY=$POCL_DIR/lib/libOpenCL.so \
      -DOpenCL_INCLUDE_DIR=/home/bianbu/space/OpenCL-Headers
    ninja -C $B -j$(nproc) && ninja -C $B -j$(nproc) build_tests
    scripts/check.py ./ pocl opencl

The translator lane is identical with -DCHIP_LLVM_USE_INTERGRATED_SPIRV=OFF. Build timeout 150 min, test timeout 90 min per lane. CHIP_ATOMICS_CACHE_BYPASS_WORKAROUND (default OFF) avoids SPV_INTEL_cache_controls decorations that some consumers reject.

Known build/link failures: with LLVM 23, every -fgpu-rdc link fails on riscv64 ([#1952](https://github.com/CHIP-SPV/chipStar/issues/1952)): `ld.bfd: /lib/riscv64-linux-gnu/crt1.o: can't link double-float modules with soft-float modules`. Root cause per reporter: compileModule() in ClangLinkerWrapper.cpp builds the TargetMachine with empty CPU, features and ABI, so riscv64 selects lp64 while distro objects are lp64d. The workaround -DUSE_NEW_OFFLOAD_DRIVER=OFF is itself broken on LLVM 23 ([#1959](https://github.com/CHIP-SPV/chipStar/issues/1959)). A hand-applied LLVM patch (proposed in [#1963](https://github.com/CHIP-SPV/chipStar/issues/1963)) is the only working RDC configuration.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Core HIP/CUDA via OpenCL (PoCL CPU) | Yes (CI) | Yes (CI, Mali/macOS) | Yes (CI on K3) |
| In-tree SPIR-V backend lane | Yes | Yes | Yes (LLVM 23) |
| llvm-spirv translator lane | Yes | Not verified | Yes |
| -fgpu-rdc (separate compilation) | Works | Not verified | Broken on LLVM 23 (4 tests, #1952) |
| fp16 samples | Built | Built | Skipped (#927) |
| hipDeviceLink sample | Built | Built | Skipped |
| Level Zero backend | Yes (Intel) | n/a | Not available (libze not in Ubuntu 26.04 riscv64) |
| Vulkan backend | CI lane | CI lane (macOS) | Not exercised |

Functional gaps: -fgpu-rdc linking (4 failing tests: TestSeparateCompilation, TestRDCNoDataLayoutWarning, TestBFloat16RDC, TestStaticLibRDCOffloadArch; these passed with LLVM 22 on the old offload driver); fp16 intrinsics (`__trunc2fp16` and similar missing); hipDeviceLink. On the PowerVR path the README documents that double kernels do not work and subgroups may not work.

Performance gaps: Data not available. No benchmark numbers for riscv64 were found; not verified whether any are published elsewhere [NEEDS VERIFICATION]. The README notes "known low-performance optimizations that are still to be done" (generic, not riscv-specific). Nothing in the repository is vectorized host code, so no delta from missing SIMD applies.

Security hardening gaps: Data not available (no hardening information found).

NaN / floating-point semantics: [#2032](https://github.com/CHIP-SPV/chipStar/issues/2032) (open): hip-tests erfinv/erfcinv double references pass NaN to Boost, which throws on hosts with quad long double (RISC-V); a test-reference bug, not a device bug. [#2031](https://github.com/CHIP-SPV/chipStar/issues/2031) (open): `__half2short_*`/`__half2ushort_*` do not saturate or map NaN to 0; it matched RISC-V searches but is not confirmed RISC-V-specific. [#1958](https://github.com/CHIP-SPV/chipStar/issues/1958) (closed): llvm.memmove emitted as overlapping OpCopyMemorySized caused wrong results in cuda-FDTD3d on RISC-V PoCL ("Data error at point (0,0,0) 10.869675 instead of 10.661907"), fixed by [PR #1964](https://github.com/CHIP-SPV/chipStar/pull/1964); the issue affects any PoCL/translator consumer, not only riscv. Many MathsTest exhaustive sweeps on k3 are listed as timeouts in tests/known_failures.yaml (line 1019, section `^k3$`).

## 7. CI/CD Infrastructure

riscv64 CI exists: [unit-tests-riscv-pocl.yml](https://github.com/CHIP-SPV/chipStar/blob/main/.github/workflows/unit-tests-riscv-pocl.yml) (121 lines), "Unit tests (RISC-V Linux PoCL)".

- Runner: `runs-on: [self-hosted, riscv64, k3]`, a native SpacemiT K3 board (8x X100, rv64gcv), paths under /home/bianbu (Bianbu OS inferred). Not QEMU, not a RISE runner. The workflow comment states there is one runner, so lanes are sequential.
- Triggers: pull_request (opened, synchronize, reopened, ready_for_review; paths-ignore docs/**) and workflow_dispatch (input math_tests). No push trigger, no schedule. Draft PRs are skipped. Concurrency cancels in-progress runs per PR. `/run-math-tests` PR comments from two named users dispatch it via run-math-tests.yml line 45.
- Steps: recursive checkout; wipe persistent build dirs when a hash of toolchain files, workflow, cmake files and option() lines changes; build and test native SPIR-V lane; build and test llvm-spirv translator lane (`if: !cancelled()`); upload test-logs-riscv-pocl on failure.
- Not covered: Vulkan, Level Zero, non-LLVM-23 lanes, RVV-specific lanes. Only OpenCL via PoCL is tested.
- Caveats: Not verified: pass/fail history of runs; single-board availability; known_failures.yaml excludes tests (cuda-FDTD3d was excluded pending #1964).

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Workflow | unit-tests-x86-intel, x86-pocl, vulkan | unit-tests-arm64-mali, macos-pocl, macos-vulkan | unit-tests-riscv-pocl |
| Hardware | Self-hosted X64, intel-dgpu, ubuntu runners | Self-hosted ARM64 Linux and macOS | Self-hosted SpacemiT K3 |
| Emulation | No | No | No |
| RISE runner | n/a | n/a | No |
| Trigger | PR | PR | PR (non-draft), dispatch |

GitLab: .gitlab-ci.yml is the Aurora/ANL pipeline and has no riscv reference. Jenkinsfile and .cirrus.yml do not exist.

## 8. Distribution and Release Status

Latest tag: v1.3.0 (20 May, year inferred as 2026; tags: v1.1-RC4, v1.2, v1.2-RC1, v1.2.1, v1.3-RC1, v1.3-RC2, v1.3.0 per git ls-remote). All riscv64 work merged on 2026-10-14 (PR #1937, #1749) is unreleased.

- GitHub release assets: unverified. The releases page shows asset counts only (v1.3.0: 3, v1.3-RC2: 2, v1.3-RC1: 4) with no filenames, so a riscv64 asset can be neither confirmed nor excluded [NEEDS VERIFICATION].
- PyPI: https://pypi.org/pypi/chipstar/json and /simple/chipstar/ do not exist (404); no package, no riscv64 wheel.
- RISE wheel builder (GitLab package index): 404 for chipstar. The [wheel builder page](https://riseproject.gitlab.io/python/wheel_builder/) does not list chipstar.
- Ubuntu 26.04 (resolute): packages.ubuntu.com shows no results for "chipStar"; Launchpad getPublishedSources for source_name=chipstar in resolute lists zero entries. Not verified: binary names python3-chipstar and libchipstar. Debian source search found nothing.
- Arch Linux RISC-V (archriscv.felixc.at): not listed (weak evidence, status page is dynamic).

What a user must do: build from source on a riscv64 machine with LLVM 21-23, a source-built PoCL with SPIR-V support, and CMake, following the recipe in section 5. For -fgpu-rdc on LLVM 23, additionally apply the unmerged LLVM patch from #1963 by hand.

## 9. Dependencies

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| LLVM | Compiler, pass plugin host, SPIR-V backend (build-dependency, critical) | Upstream LLVM 23 built on K3 runner; Ubuntu 26.04 riscv64 has clang-21 (1:21.1.8-6ubuntu1) and clang-22/llvm-22 (1:22.1.2-1ubuntu1); clang-23 not found | CI uses LLVM 23 | Distro 21 and 22 only | Large; see [LLVM report](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/llvm.md) [NEEDS VERIFICATION: link target not checked] |
| PoCL | OpenCL CPU runtime (runtime-dependency, critical) | Source-built on K3 (version not checked) | Runtime for CI lanes | Ubuntu 26.04 riscv64 has pocl-opencl-icd and libpocl2t64 6.0-7build1, but apt PoCL lacks SPIR-V support per chipStar docs | Upstream pocl/pocl; riscv64 search found 11 issues, all closed except #1088 (open since 2022-08-16, riscv64 relevance not verified); closed #1892 "RISC-V mixed double-float modules with soft-float" (2025-04-15) |
| OpenCL | ICD loader and headers (runtime-dependency, critical) | CI uses PoCL's libOpenCL.so plus OpenCL-Headers checkout | Used in CI | Ubuntu 26.04 riscv64: ocl-icd-libopencl1 2.3.4-1, opencl-headers 3.0~2025.07.22-2build1 | Khronos |
| SPIRV-LLVM-Translator | Alternate SPIR-V emitter, CHIP-SPV fork (build-dependency, optional) | Built from source on K3 | Translator lane in CI | Ubuntu 26.04 riscv64: llvm-spirv-21 21.1.5-1, libllvmspirvlib-21-dev 21.1.5-1 | Search "riscv64" in KhronosGroup/SPIRV-LLVM-Translator issues found 0 |
| CMake | Build system (build-dependency, critical) | Used natively (>= 3.20) | Used in CI | Not individually checked | Data not available: riscv64 packaging of CMake |
| Ninja | Build generator (build-dependency, optional) | Used in CI (-G Ninja) | Used in CI | Data not available: packaging status | Data not available |
| SPIRV-Tools | SPIR-V validation (runtime-dependency, optional) | Built from CHIP-SPV fork as ExternalProject (pinned commit 2d579aea) | Built within CI lanes | Ubuntu 26.04 riscv64: spirv-tools 2026.1-1 | See open issue [#2205](https://github.com/CHIP-SPV/chipStar/issues/2205) (find_package(SPIRV-Tools) does not link the found package); no report file existed for spirv-tools |
| SPIRV-Headers | SPIR-V headers (build-dependency, optional) | System copy used if found, otherwise submodule | Same | Not individually checked | Data not available |
| Boost | hip-tests references (test-dependency, optional) | Fetched as headers (CHIP_FETCH_BOOST ON) | Used by hip-tests; #2032 shows Boost throws on NaN input on quad long double hosts | Not applicable (fetched) | Data not available |
| Level Zero | Optional backend (runtime-dependency, optional) | Not used on riscv64 CI | Not tested | libze-dev and libze1 not found in Ubuntu 26.04 riscv64 | Targets Intel GPUs |

Other items from the manifest: HIP, HIPCC, hip-tests, hip-testsuite and ROCm-Device-Libs are CHIP-SPV forks consumed as git submodules and built in the K3 CI. Vulkan (optional backend, needs LLVM 24+): libvulkan-dev 1.4.341.0-1 exists in Ubuntu 26.04 riscv64, not exercised. Mesa (mesa-opencl-icd 26.2.4-1ubuntu1~26.04.1) is used by the rusticl lane, unrelated to riscv64 CI.

Deep dive, critical chain: chipStar -> LLVM 23 (with chipStar patches in llvm-patches/llvm-23) -> clang-linker-wrapper. The -fgpu-rdc failure originates in LLVM 23's clang-linker-wrapper. Upstream llvm-project PR #202736 (commit 89b969eadbaf) broke the old driver's RDC path (#1959), and upstream removes the old driver in PR #211924 (LLVM 24), per the reporter in #1959 [NEEDS VERIFICATION: upstream PR numbers come only from the issue body]. LLVM main still lowers G_MEMMOVE like G_MEMCPY in the SPIR-V backend (llvm/llvm-project#152640 added a test for it, per #1958), which chipStar works around with its own pass. The chain PoCL -> LLVM (CPU JIT) was not examined. The SPIR-V consumer on PoCL uses the SPIRV-LLVM-Translator reader, which turns every OpCopyMemorySized into llvm.memcpy (undefined for overlap).

## 11. Known Bugs and Active Issues

(Section 10 omitted: chipStar has no dependent package ecosystem that must be enabled on riscv64.)

Items marked "Read" in the notes have body content summarized below; items marked "Title only" are known by title and state only, with bodies not verified [NEEDS VERIFICATION].

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#1952](https://github.com/CHIP-SPV/chipStar/issues/1952) | RISC-V: -fgpu-rdc link fails with LLVM 23, clang-linker-wrapper emits a soft-float wrapper object | Open (2026-10-14) | High | Read. 4 RDC tests fail. No upstream LLVM issue. Distinct from #921 (old llvm-mc, fixed in llvm#112041) |
| [#1963](https://github.com/CHIP-SPV/chipStar/issues/1963) | Add llvm-23 patch: clang-linker-wrapper must build the RISC-V wrapper object with the host float ABI | Open (2026-10-14) | High | Read. Proposes 0008-linker-wrapper-riscv-host-abi.patch (features +m,+a,+f,+d,+c,+zicsr,+zifencei; lp64d). Applied by hand on the K3 runner. AI-generated per page |
| [PR #1953](https://github.com/CHIP-SPV/chipStar/pull/1953) | cmake: default to the old offload driver on riscv64 | Open, draft | Medium | Read. Superseded or ineffective given #1959. Adds CanaryLinkerWrapperSoftFloat test |
| [#1959](https://github.com/CHIP-SPV/chipStar/issues/1959) | LLVM 23: -fgpu-rdc is broken with USE_NEW_OFFLOAD_DRIVER=OFF | Open (2026-10-14) | High | Read. Reproduced on x86_64 as well, not riscv-specific. Linked PR #1961 open |
| [#927](https://github.com/CHIP-SPV/chipStar/issues/927) | RISC-V Missing intrinsics for fp16 | Open (2024-09-18) | Medium | Read. Body: "Compile fp16 samples to expose error. Missing __trunc2fp16 and similar." No comments |
| [#2032](https://github.com/CHIP-SPV/chipStar/issues/2032) | hip-tests: erfinv/erfcinv double references pass NaN to Boost, which throws on hosts with quad long double (RISC-V) | Open (2026-10-18) | Low | Title only. Test-reference bug |
| [#2031](https://github.com/CHIP-SPV/chipStar/issues/2031) | __half2short_* and __half2ushort_* do not saturate out of range inputs or map NaN to 0 | Open (2026-10-18) | Medium | Title only; RISC-V link unconfirmed |
| [#1958](https://github.com/CHIP-SPV/chipStar/issues/1958) | LLVM 23 SPIR-V backend emits llvm.memmove as overlapping OpCopyMemorySized | Closed by PR #1964 | Was high (correctness) | Read. Temporary workaround pass; canary test fails once upstream LLVM fixes it |
| [#1725](https://github.com/CHIP-SPV/chipStar/issues/1725) | TestFix1508VolatileGlobalStaleness fails on flag timeouts under CPU load (RISC-V PoCL) | Closed, fixed by PR #1728 | Low | Title only |
| [#1729](https://github.com/CHIP-SPV/chipStar/issues/1729) | known_failures.yaml: 162 entries exclude only passing tests on RISC-V PoCL | Closed via PR #1749 | Low | Title only |
| [#922](https://github.com/CHIP-SPV/chipStar/issues/922) | RISC-V OpenCL runtime failure InvalidBuiltinSetName | Closed 2025-03-20 | Low | PowerVR path; workaround: remove -gdwarf-4 |

Correctness bugs: #1958 (fixed, wrong numerical result on K3), #2031 (open), #1952/#1959 (labelled category:correctness). Open issues #2037, #1594, #2205 matched RISC-V searches but appear unrelated. Performance bugs: none found (no matching issues were found for "riscv64 performance", "riscv64 bug is:open" or "riscv nan floating").

## 12. Objections and Upstream Blockers

Stated objections: none found. No issue or PR shows a maintainer rejecting RISC-V work; the sole closed-unmerged PR (#919, "Add riscv") has no description or comments, so the reason it was closed is not evidenced.

Technical blockers: (1) LLVM 23 clang-linker-wrapper soft-float host object (#1952, #1963), which requires an upstream LLVM fix; none is filed. (2) Old offload driver unusable on LLVM 23 (#1959). (3) fp16 intrinsics (#927), open since 2024-09. (4) hipDeviceLink skipped without a tracked issue (Data not available: no issue found for it).

Organizational blockers: single maintainer concentration (Velesko), single self-hosted K3 runner, and no release containing the riscv64 work. No RISE involvement (no membership, no blog post mention in RSS feed titles or site search, no riseproject-dev repository for chipStar; Data not available: full organization repository listing) [NEEDS VERIFICATION].

Acceptance probability: upstream acceptance of riscv64 changes is demonstrated by merged PR #1937 and #1749 and by the maintainer authoring the issues; no external-contributor port request was observed, so acceptance of outside RISC-V PRs is not evidenced [NEEDS VERIFICATION].

## 13. Readiness Assessment

- **Color:** blue ()
- **Release provider:** none
- Optimization-purpose project: no.

Justification: Upstream runs a native riscv64 CI lane on every non-draft PR (self-hosted SpacemiT K3, PoCL, LLVM 23, native SPIR-V backend and llvm-spirv translator) that builds chipStar and runs scripts/check.py, see [unit-tests-riscv-pocl.yml](https://github.com/CHIP-SPV/chipStar/blob/main/.github/workflows/unit-tests-riscv-pocl.yml) and [PR #1937](https://github.com/CHIP-SPV/chipStar/pull/1937). No riscv64 release asset, PyPI wheel, RISE wheel or Ubuntu 26.04 package was found (GitHub release assets are unverified), so the grade is blue. It is not red: core functionality works, and only the -fgpu-rdc link is broken on LLVM 23 ([#1952](https://github.com/CHIP-SPV/chipStar/issues/1952), 4 RDC tests). The fp16 and hipDeviceLink samples are skipped on riscv64 ([#927](https://github.com/CHIP-SPV/chipStar/issues/927)). Not verified: pass/fail of the CI runs. The lane is a self-hosted K3 runner, not a RISE runner.

Pending work that could change the grade: open issue #1952; issue #1963 (patch applied by hand on the K3 runner, no upstream LLVM issue or PR yet); draft PR #1953 (superseded or ineffective per #1959); issue #927. Merged riscv64 work from 2026-10-14 (PR #1937, #1749) is unreleased since the latest tag is v1.3.0 (May 2026). No RISE involvement found. Publishing a riscv64 release artifact upstream, with test execution already in place, would move it toward green; the unverified GitHub release assets should be re-checked.

## 14. Investment Analysis

RISE check: no RISE-funded or RISE-run work on chipStar was found (not a member; no blog posts, repos, runners or RFP mentions found; not verified beyond the 10 most recent RSS blog titles). No existing work is subtracted from the sizing below. Effort figures are the author's estimates, not sourced from upstream.

### 14.1 Functional Enablement

- Upstream the RISC-V host-ABI fix for clang-linker-wrapper in llvm-project and land the llvm-23 patch (#1963); close #1952 and #1959 tracking. Estimate 3 person-weeks.
- Implement fp16 conversion intrinsics for riscv64 (`__trunc2fp16` and similar, #927) and enable the fp16 samples. Estimate 3 person-weeks.
- Investigate and enable hipDeviceLink on riscv64. Estimate 2 person-weeks.
- Fix the host-side test references (#2032) and verify #2031 on K3. Estimate 1 person-week.

### 14.2 Performance Optimization

No performance data exists. First step is a benchmark baseline (HeCBench or hip-tests timings on K3 versus arm64) to find out whether PoCL/RVV code generation or chipStar runtime overhead dominates. Estimate 4 person-weeks for baseline and analysis; optimization sizing deferred. Since chipStar has no host SIMD code, gains would come from PoCL/LLVM, outside this project.

### 14.3 CI/CD Infrastructure

- Add a second riscv64 runner (single-board risk) and consider a RISE runner. Estimate 2 person-weeks plus hardware.
- Publish pass/fail history and decide whether the lane is a required check. Estimate 1 person-week.
- Add a native riscv64 release artifact (tarball or container) to the release workflow. Estimate 3 person-weeks.

### 14.4 Ecosystem Enablement

Not applicable: no dependent package ecosystem. Distro packaging (Debian/Ubuntu) of chipStar plus a SPIR-V-capable PoCL would be the relevant step; estimate 6 person-weeks [NEEDS VERIFICATION: no packaging effort was found].

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Upstream LLVM linker-wrapper RISC-V ABI fix, land llvm-23 patch | 3 | chipStar + LLVM RISC-V contributors | Critical |
| Functional | fp16 intrinsics on riscv64 (#927) | 3 | chipStar maintainers | High |
| Functional | hipDeviceLink on riscv64 | 2 | chipStar maintainers | Medium |
| Functional | Fix #2032 / verify #2031 | 1 | chipStar maintainers | Low |
| Performance | Baseline benchmarks on K3 vs arm64 | 4 | Chip company / RISE | Medium |
| CI/CD | Second runner, visible pass/fail, required check | 3 | Chip company / RISE | High |
| CI/CD | riscv64 release artifact | 3 | chipStar maintainers | High |
| Ecosystem | Distro packaging with SPIR-V-capable PoCL | 6 | Distro maintainers | Medium |

## 15. References

- [chipStar repository](https://github.com/CHIP-SPV/chipStar)
- [chipStar homepage](https://chip-spv.github.io/chipStar/)
- [unit-tests-riscv-pocl.yml](https://github.com/CHIP-SPV/chipStar/blob/main/.github/workflows/unit-tests-riscv-pocl.yml)
- [chipStar workflows directory](https://github.com/CHIP-SPV/chipStar/tree/main/.github/workflows)
- [chipStar releases](https://github.com/CHIP-SPV/chipStar/releases)
- [Getting_Started.md](https://github.com/CHIP-SPV/chipStar/blob/main/docs/Getting_Started.md)
- [Issue #922](https://github.com/CHIP-SPV/chipStar/issues/922)
- [Issue #927](https://github.com/CHIP-SPV/chipStar/issues/927)
- [Issue #1725](https://github.com/CHIP-SPV/chipStar/issues/1725)
- [Issue #1729](https://github.com/CHIP-SPV/chipStar/issues/1729)
- [Issue #1952](https://github.com/CHIP-SPV/chipStar/issues/1952)
- [Issue #1958](https://github.com/CHIP-SPV/chipStar/issues/1958)
- [Issue #1959](https://github.com/CHIP-SPV/chipStar/issues/1959)
- [Issue #1963](https://github.com/CHIP-SPV/chipStar/issues/1963)
- [Issue #2031](https://github.com/CHIP-SPV/chipStar/issues/2031)
- [Issue #2032](https://github.com/CHIP-SPV/chipStar/issues/2032)
- [Issue #2205](https://github.com/CHIP-SPV/chipStar/issues/2205)
- [PR #828](https://github.com/CHIP-SPV/chipStar/pull/828)
- [PR #919](https://github.com/CHIP-SPV/chipStar/pull/919)
- [PR #1749](https://github.com/CHIP-SPV/chipStar/pull/1749)
- [PR #1937](https://github.com/CHIP-SPV/chipStar/pull/1937)
- [PR #1953](https://github.com/CHIP-SPV/chipStar/pull/1953)
- [PR #1964](https://github.com/CHIP-SPV/chipStar/pull/1964)
- [RISE members](https://riseproject.dev/members/)
- [RISE Python wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [RISE blog feed](https://riseproject.dev/feed/)
- Local clone evidence: git history and files of CHIP-SPV/chipStar at HEAD 9b4b0241b98ebef829c4be99ce43b9cc3dd2f7c7 (2026-12-04)
- Ubuntu 26.04 (resolute) riscv64 package checks via Launchpad API and packages.ubuntu.com