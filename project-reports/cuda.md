---
title: CUDA
parent: Project Reports
color: red
dependencies:
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: LLVM
    relation: build-dependency
    criticality: optional
  - name: glibc
    relation: runtime-dependency
    criticality: critical
  - name: NVIDIA open-gpu-kernel-modules
    relation: runtime-dependency
    criticality: critical
---

{% include dependency-graph.html slug="dependencies" subset="cuda" %}

# CUDA

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** red<br/>
**Scope:** RISC-V (riscv64/linux) support status for CUDA<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

CUDA is NVIDIA's proprietary GPU compute platform: the toolkit includes the nvcc compiler, a runtime library, GPU-accelerated libraries (cuBLAS, cuDNN, NCCL and others) and debugging and profiling tools ([CUDA Toolkit page](https://developer.nvidia.com/cuda-toolkit)). The latest release named on the toolkit page is CUDA 13.5.

- **Governance:** single-vendor. NVIDIA Corporation is the sole owner and developer. No foundation, no MAINTAINERS file and no external maintainers were found.
- **License:** proprietary, the CUDA Toolkit End User License Agreement. Only components listed as distributable in its Attachment A may be redistributed, and use is licensed for NVIDIA GPUs only. Some bundled third-party parts carry their own licenses (GPLv3 for CUDA-GDB, Apache-2.0 for Thrust, the LLVM license) [NEEDS VERIFICATION] ([CUDA EULA](https://docs.nvidia.com/cuda/eula/index.html)).
- **Open pieces:** cuda-samples, CCCL, cuda-python and open-gpu-kernel-modules are public on GitHub. None has a riscv64 directory or assembly file [NEEDS VERIFICATION].
- **Sponsor relationship to RISC-V:** NVIDIA is a Premier member of RISE ([RISE members](https://riseproject.dev/members/)). Membership is not evidence of a CUDA project in RISE.
- **Community stance on new ports:** there is no community process. NVIDIA alone decides which host architectures to support. Its public statement is "Our goal is to support all major architectures with CUDA. This includes x86, Arm, and now RISC-V" ([The Register](https://www.theregister.com/2025/07/21/nvidia_cuda_riscv), update of 2025-07-23).

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2022-05-12 | Issue #114 "[Request] RISC-V architecture" opened on open-gpu-kernel-modules by jackghg | [issue #114](https://github.com/NVIDIA/open-gpu-kernel-modules/issues/114) |
| 2022-05-13 | PR #152 "Port to RISC-V Linux" opened by SEmmmer (co-author imkiva). Description: experimental, "just compiles under QEMU", tested with a Fedora RISC-V kernel | [PR #152](https://github.com/NVIDIA/open-gpu-kernel-modules/pull/152) |
| 2022-05-13 | NVIDIA collaborator mtijanic: NVIDIA must "figure out internally how to handle additional architectures first". CLA Assistant flags an unsigned CLA | [PR #152](https://github.com/NVIDIA/open-gpu-kernel-modules/pull/152) |
| 2022-05-15 | Last force-push to the PR branch (3 commits) | [PR #152](https://github.com/NVIDIA/open-gpu-kernel-modules/pull/152) |
| 2022-05-19 | Issue #114 locked and converted to Discussion #242 | [issue #114](https://github.com/NVIDIA/open-gpu-kernel-modules/issues/114) |
| 2025-07-18 | NVIDIA (Frans Sijstermans, per secondary coverage) announces at RISC-V Summit China that CUDA will support RISC-V CPUs as host CPU. The date is inferred from the article's "Friday" wording | [The Register](https://www.theregister.com/2025/07/21/nvidia_cuda_riscv) |
| 2025-07-23 | NVIDIA spokesperson update: timing depends on HPC-ready RISC-V systems | [The Register](https://www.theregister.com/2025/07/21/nvidia_cuda_riscv) |
| 2025-12-03 | X547 comments on PR #152: ran it on a HiFive Unmatched under Haiku. Display output works only after reconnecting to a different GPU port, on every boot. Nouveau shows the same problem | [PR #152](https://github.com/NVIDIA/open-gpu-kernel-modules/pull/152) |
| 2026-12-04 | No NVIDIA riscv64 toolkit, driver or download found | [CUDA Toolkit page](https://developer.nvidia.com/cuda-toolkit) |

Key contributors: SEmmmer and imkiva (community, kernel-driver port); mtijanic (NVIDIA collaborator). Is it upstream? No. The toolkit has no riscv64 build. The only code is PR #152, which is open and unmerged for the kernel driver, not for CUDA. First riscv commit date and author for CUDA proper: Data not available, the source is closed and has no public history.

Discrepancy: [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/nvidias-cuda-platform-now-supports-risc-v-support-brings-open-source-instruction-set-to-ai-platforms-joining-x86-and-arm) headlines "now supports". The Register and the NVIDIA spokesperson describe a goal without timeline. This report treats it as a goal, not a shipped product. A less authoritative source (techyorker.com) expects pilots in 2026; that is unconfirmed [NEEDS VERIFICATION].

## 3. Upstream Support Tier

No formal tier policy is published. The CUDA 13.5 [Installation Guide for Linux](https://docs.nvidia.com/cuda/developer-preview/13.4/cuda-installation-guide-linux/index.html) lists only x86_64, ARM64-SBSA and ARM64-Jetson (cross-development only, Ubuntu 24.04). riscv64 is not mentioned in the guide.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Official toolkit | Yes | Yes (SBSA, Jetson cross) | None |
| Official apt repo | Yes | Yes | None: [ubuntu2404/riscv64](https://developer.download.nvidia.com/compute/cuda/repos/ubuntu2404/riscv64/) returns HTTP 404 |
| Public CI | Not public (closed source) | Not public | None |
| Ubuntu 26.04 `cuda-*` packages | amd64 | arm64 | None found |

## 4. Technical Architecture and RISC-V-Specific Subsystems

CUDA is closed source, so toolkit internals (nvcc, runtime, libraries) cannot be inspected for riscv64 code. No arch/riscv directories, no .S files and no SIMD dispatch for riscv64 were found in the open CUDA repositories (cuda-samples, CCCL, cuda-python) [NEEDS VERIFICATION]. The JIT components (NVRTC, PTX JIT) target NVIDIA GPUs only, so a host-CPU JIT backend is not applicable.

The only riscv64 host-side code is PR #152 (kernel driver, unmerged). Findings from the diff are not verified against the raw diff [NEEDS VERIFICATION]:

| Component | amd64 | arm64 | riscv64 (PR #152) |
|---|---|---|---|
| Cache / write-combine flush (nv-linux.h, nvidia-drm-linux.c) | Supported | Supported | Partial: `fence.i` used for both flushes, which is an instruction fence and questionable for data or write-combine flushing |
| Page protection (nv-pgprot.h) | Supported | Supported | Partial, possible bug: `NV_PGPROT_READ_ONLY` uses `pgprot_mod(old_prot, 0, PAGE_READ)` with clear mask 0, so the write bit is never cleared |
| Speculation barrier | Supported | Supported | Stub (empty macro) |
| ffs (nvmisc.h) | Supported | Supported | Scalar C fallback |
| Build flags (Kbuild, Makefiles) | Supported | Supported | `-march=rv64imac -mabi=lp64` (soft float per commit c9c4080), `riscv64` to `riscv` mapping |
| nvprintf.h condition | n/a | n/a | Workaround: `NVCPU_IS_RISCV64` often denotes NVIDIA's RISC-V Falcon microcontrollers, not a RISC-V host |

Nvidia GPUs already embed RISC-V microcontrollers (Falcon); this is unrelated to CUDA host support ([The Register](https://www.theregister.com/2025/07/21/nvidia_cuda_riscv)). The 2021 paper [Supporting CUDA for an extended RISC-V GPU architecture](https://arxiv.org/abs/2109.00673) concerns CUDA source on a RISC-V GPU, which is a different problem.

## 5. Build System, Cross-Compilation, and Toolchain

Data not available: NVIDIA publishes no riscv64 build documentation. The [CUDA Toolkit page](https://developer.nvidia.com/cuda-toolkit) has no build system, cmake or configure commands, Dockerfile or QEMU guidance. The toolkit is distributed as binaries, so no upstream build exists.

Documented host compilers for x86_64 and Arm64 SBSA only (not riscv64):

| Compiler | Supported versions |
|---|---|
| GCC | 6.x to 16.x (minimum GCC 6 since CUDA 11.0; C++20 needs GCC 10) |
| Clang | 7.x to 22.x (C++20 needs Clang 11) |
| NVHPC | 26.9 |
| XLC, ICC | Not supported |

Since CUDA 13.4, libc++ is supported with Clang 22 or later and `-stdlib=libc++`. glibc is validated per OS, up to 2.43 on Ubuntu 26.04 [NEEDS VERIFICATION]. For the community kernel driver, PR #152 builds under QEMU with Fedora RISC-V; the open-gpu-kernel-modules README lists `TARGET_ARCH=aarch64|x86_64` only ([issue #114](https://github.com/NVIDIA/open-gpu-kernel-modules/issues/114)).

Host toolchains exist in Ubuntu 26.04 riscv64 (gcc-15 15.2.0-16ubuntu1, clang 1:21.1.6-71) [NEEDS VERIFICATION], so the missing piece is nvcc and the driver, not the host compiler.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

Functional gap: everything. There is no riscv64 CUDA toolkit, runtime, library or proprietary driver. A RISC-V host with an NVIDIA GPU is not covered by NVIDIA documentation.

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| nvcc and runtime | Yes | Yes | None |
| cuBLAS, cuDNN, NCCL | Yes | Yes | None (0 published riscv64 builds in Ubuntu resolute) [NEEDS VERIFICATION] |
| Driver / kernel modules | Yes | Yes | None official; community PR #152 only |
| Ubuntu `nvidia-cuda-toolkit` | amd64 | arm64, ppc64el | None |

Ubuntu has a riscv64 build of nvidia-cuda-toolkit-doc 11.5.2-1ubuntu1 ([Launchpad](https://launchpad.net/ubuntu/kinetic/riscv64/nvidia-cuda-toolkit-doc/11.5.2-1ubuntu1)); it is an architecture-independent documentation package, not toolkit support.

Performance, security hardening and floating-point semantics gaps: Data not available, nothing runs on riscv64 to measure. No benchmark data was found. Not verified: public benchmark and bug reports [NEEDS VERIFICATION].

## 7. CI/CD Infrastructure

No riscv64 CI exists for CUDA, and no public CI of any architecture was found. CUDA is closed source; the [CUDA Toolkit page](https://developer.nvidia.com/cuda-toolkit) has no CI, buildbot, Jenkins or GitLab links and its only GitHub link is the [Accelerated Computing Hub](https://github.com/NVIDIA/accelerated-computing-hub). No CUDA-specific riscv64 CI, buildbot, Jenkins or GitLab page was found.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Public CI config | None public | None public | None |
| RISE runners | n/a | n/a | Not used for CUDA. RISE runners (`ubuntu-24.04-riscv`, Scaleway EM-RV1) have no GPU involvement |

## 8. Distribution and Release Status

- **NVIDIA official:** none. Installation guide lists x86_64, ARM64-SBSA and ARM64-Jetson. The apt repo path for riscv64 returns HTTP 404.
- **Ubuntu 26.04 (resolute):** 35 `cuda-*` packages searched on [packages.ubuntu.com](https://packages.ubuntu.com/search?keywords=CUDA&suite=resolute&searchon=names&section=all), listed for amd64 and arm64 only (cuda-nsight-13-1 amd64 only). A separate Launchpad API check found `cuda` 13.4.3-0ubuntu1 published for amd64, amd64v3 and arm64, and `nvidia-cuda-toolkit` 12.4.131~12.4.1-8 for amd64, amd64v3, arm64 and ppc64el. No riscv64 in either.- **PyPI:** `https://pypi.org/pypi/cuda/json` returns 404; `https://pypi.org/simple/cuda/` lists no files. For `cuda-python`, the latest version is 13.5.0, visible older wheels cover only aarch64, ppc64le, x86_64 and win_amd64; not verified: the 13.5.0 file list [NEEDS VERIFICATION].
- **RISE wheel builder:** [wheel builder](https://riseproject.gitlab.io/python/wheel_builder/) lists no package with cuda, nvidia or gpu in its name.
- **Arch Linux RISC-V:** the [status page](https://archriscv.felixc.at/.status/status.htm) lists `cuda` as "DEP MISSING" 12 times, blocking cudnn, nccl, cutensor, python-cuda-pathfinder, python-cuda-bindings, python-cuda-core and python-numba-cuda. Upstream Arch x86_64 has `cuda` 13.5.0.
- **conda-forge:** [conda-forge-bot#7259](https://github.com/conda-forge/conda-forge-bot/pull/7259) (closed 2026-11-23) ignores NVIDIA repack feedstocks in the linux-riscv64 migrator, which implies they have no riscv64 build [NEEDS VERIFICATION, PR content not fully verified].

What a user must do: nothing works today. There is no path to a working riscv64 CUDA binary; the source is closed, so nobody else can port it.

## 9. Dependencies

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| GCC | build-dependency, critical | Available (gcc-15 in Ubuntu 26.04 riscv64) | Not assessed | Released in Ubuntu | Mature riscv64 support |
| LLVM | build-dependency, optional | Available (clang 1:21.1.6-71 in Ubuntu 26.04 riscv64) | Not assessed | Released in Ubuntu | Mature riscv64 support |
| glibc | runtime-dependency, critical | Not verified | Not assessed | Not checked | Data not available |
| NVIDIA open-gpu-kernel-modules | runtime-dependency, critical | PR #152 compiles under QEMU, unmerged | None | None | One community contributor pair; NVIDIA stance: review pending internal architecture decision |

Indirect and related components (all proprietary, no riscv64 build found, 0 published Ubuntu riscv64 builds in resolute): nvidia-cuda-toolkit, nvidia-cuda-dev, nvidia-cuda-gdb, cuBLAS (libcublas12), cuDNN (nvidia-cudnn, libcudnn9-dev), NCCL (libnccl2). The NVIDIA proprietary driver (nvidia-driver-580) is not verified in Ubuntu [NEEDS VERIFICATION]; NVIDIA's platform list shows x86_64 and arm64 only.

Dependency depth: the critical chain is blocked at the NVIDIA-controlled layer (driver, nvcc, libraries). The host toolchain and libc are not the blocker. Data not available: dependency graph status.

## 10. Ecosystem Status

Many packages depend on CUDA (PyTorch, Triton, UCX, warp-lang, CUDA Python bindings). On riscv64 they are only available CPU-only:

- RISE [python-wheels](https://github.com/riseproject-dev/python-wheels) builds CUDA-named packages with CUDA disabled. libucx-cu12 is built `--without-cuda` under the CUDA-suffixed name so that libucxx-cu12 resolves; its patch states "NVIDIA provides no CUDA toolkit" for riscv64 and is marked Upstream-Status: Inappropriate. warp-lang is built with `build_lib.py --no-cuda`. torch uses `+cpu` builds. A mooncake-transfer-engine-non-cuda build also exists.
- [triton-lang/triton#12753](https://github.com/triton-lang/triton/pull/12753) (closed 2026-11-13) skips NVIDIA toolchain downloads on unsupported platforms [NEEDS VERIFICATION, PR content not fully verified].
- No RISE blog post, RFP or funded project about CUDA was found; 40 listed post titles include no CUDA, GPU or NVIDIA title. Not verified: post bodies [NEEDS VERIFICATION].
- Coverage fraction: Data not available, no source quantifies it.

## 11. Known Bugs and Active Issues

No public tracker exists for CUDA. Related items:

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [open-gpu-kernel-modules PR #152](https://github.com/NVIDIA/open-gpu-kernel-modules/pull/152) | Port to RISC-V Linux | Open, unmerged since 2022-05 | Blocking | Unsigned CLA; NVIDIA wants an internal architecture decision first |
| [issue #114](https://github.com/NVIDIA/open-gpu-kernel-modules/issues/114) | [Request] RISC-V architecture | Closed, converted to Discussion #242 | Informational | Not verified: Discussion #242 content |
| PR #152 comment 2025-12-03 | Display output works only after reconnecting to a different GPU port on every boot (Haiku, HiFive Unmatched) | Reported | Medium | Nouveau shows the same problem |

Correctness concerns from the PR #152 diff (unverified against raw diff) [NEEDS VERIFICATION]: read-only page protection mask does not clear the write bit; `fence.i` used for cache and write-combine flushes; speculation barrier is empty.

Adjacent, not CUDA bugs: [ROCm/TheRock#8471](https://github.com/ROCm/TheRock/issues/8471) "riscv64 host enablement for ROCm" and [pytorch/pytorch#203797](https://github.com/pytorch/pytorch/issues/203797) (matrix_exp hangs on a small batch with NaN, RISC-V) are known by title only; content not verified [NEEDS VERIFICATION]. Benchmarks: none found.

## 12. Objections and Upstream Blockers

- **Organizational (primary):** the source is closed. Only NVIDIA can port it. NVIDIA stated in 2022 that it must decide internally how to handle additional architectures ([PR #152](https://github.com/NVIDIA/open-gpu-kernel-modules/pull/152)).
- **Hardware:** NVIDIA says timing depends on HPC-ready RISC-V systems; secondary coverage cites a dependency on RVA23 server-class hardware and virtualization-based development [NEEDS VERIFICATION].
- **Technical:** the community port is partial (see section 4), and the `NVCPU_IS_RISCV64` macro conflates Falcon microcontrollers and RISC-V hosts.
- **Legal:** the author of PR #152 has not signed the NVIDIA CLA.
- **Acceptance probability:** Data not available. NVIDIA's stated goal supports eventual support, but no timeline exists and there is no objection or acceptance process visible externally.

## 13. Readiness Assessment

- **Color:** red
- **Release provider:** none
- **Justification:** CUDA is closed-source and NVIDIA ships no riscv64 toolkit, driver or library: the [CUDA 13.5 Linux Installation Guide](https://docs.nvidia.com/cuda/developer-preview/13.4/cuda-installation-guide-linux/index.html) lists only x86_64, ARM64-SBSA and ARM64-Jetson. The [NVIDIA apt repo](https://developer.download.nvidia.com/compute/cuda/repos/ubuntu2404/riscv64/) returns 404 and Ubuntu has no riscv64 build of it. The Arch RISC-V status page lists `cuda` as "DEP MISSING" for dependents. Because the source is closed, nobody else can port it, so there is no functional riscv64 path today. NVIDIA's [2025-07 announcement](https://www.theregister.com/2025/07/21/nvidia_cuda_riscv) is only a stated goal with no timeline. There is no upstream CI and no public tracker. Confidence is medium: the red grade rests on there being nothing that runs, not on a documented defect.
- **Pending work that could change the grade:** NVIDIA announced RISC-V host-CPU support for CUDA on 2025-07-18 at RISC-V Summit China; the Register update of 2025-07-23 quotes NVIDIA saying "Our goal is to support all major architectures with CUDA", with timing dependent on HPC-ready RISC-V systems. A release would move this off red. The community kernel-driver port [NVIDIA/open-gpu-kernel-modules#152](https://github.com/NVIDIA/open-gpu-kernel-modules/pull/152) has been open and unmerged since 2022-05 (last activity a 2025-12-03 Haiku/HiFive Unmatched test report). NVIDIA is a RISE Premier member, but no RISE CUDA project exists. RISE only builds CPU-only riscv64 wheels for CUDA-named packages.
## 14. Investment Analysis

RISE check: no RISE CUDA project, RFP or funded work was found, so nothing is already covered. RISE's CPU-only wheel builds for CUDA-named packages are the only related work and need no new sizing. Effort numbers below are estimates for planning, not sourced figures.

### 14.1 Functional Enablement

A riscv64 CUDA toolkit and driver can only come from NVIDIA. External investment cannot deliver it directly. Feasible levers: engage NVIDIA through its RISE Premier membership and RISC-V International to learn the timeline and hardware requirements; evaluate and test PR #152 on available hardware, including the page-protection and flush issues listed in section 4.

### 14.2 Performance Optimization

Not applicable until a toolkit exists. CPU-side host performance would matter only for host-bound workloads; no data is available.

### 14.3 CI/CD Infrastructure

Prepare riscv64 hardware with PCIe GPU slots for testing, since RISE runners have no GPU. Nothing to wire until NVIDIA publishes a driver or toolkit.

### 14.4 Ecosystem Enablement

Continue CPU-only riscv64 builds of CUDA-named packages through RISE python-wheels. Track dependents blocked by the missing `cuda` package (cudnn, nccl, cutensor and the python-cuda-* packages on Arch).

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Engage NVIDIA on riscv64 host timeline and hardware requirements | 2 | RISE / company liaison | High |
| Functional | Test and review PR #152 kernel-driver port on real hardware with a GPU | 6 | Internal kernel team | Medium |
| Functional | Riscv64 CUDA toolkit and driver | Not sizable externally | NVIDIA | Critical |
| CI/CD | GPU-equipped riscv64 test host | 4 | Internal / RISE | Low |
| Ecosystem | Maintain CPU-only riscv64 wheels for CUDA-named packages | 2 per quarter | RISE python-wheels | Medium |

## 15. References

- [CUDA Toolkit page](https://developer.nvidia.com/cuda-toolkit)
- [CUDA 13.5 Installation Guide for Linux](https://docs.nvidia.com/cuda/developer-preview/13.4/cuda-installation-guide-linux/index.html)
- [CUDA EULA](https://docs.nvidia.com/cuda/eula/index.html)
- [NVIDIA apt repo ubuntu2404/riscv64 (HTTP 404)](https://developer.download.nvidia.com/compute/cuda/repos/ubuntu2404/riscv64/)
- [The Register, 2025-07-21 (updated 2025-07-23)](https://www.theregister.com/2025/07/21/nvidia_cuda_riscv)
- [Tom's Hardware coverage](https://www.tomshardware.com/pc-components/gpus/nvidias-cuda-platform-now-supports-risc-v-support-brings-open-source-instruction-set-to-ai-platforms-joining-x86-and-arm)
- [open-gpu-kernel-modules PR #152](https://github.com/NVIDIA/open-gpu-kernel-modules/pull/152)
- [open-gpu-kernel-modules issue #114](https://github.com/NVIDIA/open-gpu-kernel-modules/issues/114)
- [RISE members](https://riseproject.dev/members/)
- [RISE python-wheels](https://github.com/riseproject-dev/python-wheels)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [Ubuntu 26.04 CUDA package search](https://packages.ubuntu.com/search?keywords=CUDA&suite=resolute&searchon=names&section=all)
- [Ubuntu nvidia-cuda-toolkit-doc riscv64 build](https://launchpad.net/ubuntu/kinetic/riscv64/nvidia-cuda-toolkit-doc/11.5.2-1ubuntu1)
- [Arch Linux RISC-V status](https://archriscv.felixc.at/.status/status.htm)
- [conda-forge-bot#7259](https://github.com/conda-forge/conda-forge-bot/pull/7259)
- [triton-lang/triton#12753](https://github.com/triton-lang/triton/pull/12753)
- [Accelerated Computing Hub](https://github.com/NVIDIA/accelerated-computing-hub)
- [Supporting CUDA for an extended RISC-V GPU architecture (arXiv 2109.00673)](https://arxiv.org/abs/2109.00673)
- [ROCm/TheRock#8471](https://github.com/ROCm/TheRock/issues/8471)
- [pytorch/pytorch#203797](https://github.com/pytorch/pytorch/issues/203797)
