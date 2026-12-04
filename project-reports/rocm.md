---
title: ROCm
parent: Project Reports
color: orange
dependencies:
  - name: LLVM
    relation: runtime-dependency
    criticality: critical
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: rocm-cmake
    relation: build-dependency
    criticality: critical
  - name: ROCR-Runtime
    relation: runtime-dependency
    criticality: critical
  - name: ROCm CLR (HIP runtime)
    relation: runtime-dependency
    criticality: critical
  - name: rocm-device-libs
    relation: runtime-dependency
    criticality: critical
  - name: ROCm-CompilerSupport (comgr)
    relation: runtime-dependency
    criticality: critical
  - name: zstd
    relation: runtime-dependency
    criticality: critical
  - name: zlib
    relation: runtime-dependency
    criticality: critical
  - name: libdrm
    relation: runtime-dependency
    criticality: critical
  - name: numactl
    relation: runtime-dependency
    criticality: critical
  - name: elfutils
    relation: runtime-dependency
    criticality: critical
  - name: RCCL
    relation: runtime-dependency
    criticality: optional
  - name: Boost
    relation: runtime-dependency
    criticality: optional
  - name: SQLite
    relation: runtime-dependency
    criticality: optional
  - name: yaml-cpp
    relation: runtime-dependency
    criticality: optional
  - name: fmt
    relation: runtime-dependency
    criticality: optional
  - name: msgpack
    relation: runtime-dependency
    criticality: optional
  - name: OpenBLAS
    relation: test-dependency
    criticality: optional
  - name: googletest
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="rocm" %}

# ROCm

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for ROCm<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

ROCm is AMD's open software stack for AMD Instinct, Radeon and Ryzen AI GPUs on Linux and Windows ([ROCm documentation](https://rocm.docs.amd.com/)). The repository [ROCm/ROCm](https://github.com/ROCm/ROCm) is a manifest and documentation meta-repo, not a code repo. Top level: CHANGELOG.md, CMakeLists.txt, CONTRIBUTING.md, GOVERNANCE.md, LICENSE, README.md, cmake/, default.xml, docs/, tools/. It holds no .c, .cpp, .h or .S files. Its CMakeLists.txt declares `project(ROCm VERSION 5.7.1 LANGUAGES NONE)` and builds only docs. The component list is in default.xml (revision refs/tags/rocm-7.2.0), which names, among others, ROCK-Kernel-Driver, llvm-project, HIPIFY, ROCdbgapi, ROCgdb, composable_kernel, rccl, rocm-libraries, rocm-systems, rocm-cmake, aomp and flang. The rocm-libraries super-repo holds hipblas, hipblaslt, hipfft, miopen, rocblas, rocfft, rocprim, rocrand, rocsolver, rocsparse, rocthrust, tensile and others.

Governance: ROCm/ROCm GOVERNANCE.md says "This document has moved" and points to [TheRock GOVERNANCE.md](https://github.com/ROCm/TheRock/blob/main/GOVERNANCE.md), which states "ROCm is led and managed by AMD". Maintainers are appointed by AMD; owners differ per repo via CODEOWNERS. Contributors may file issues, post in Discussions (an "Ideas" category exists for larger features) and submit PRs that should link an issue and include tests. Components inherited from external projects (LLVM, kernel driver) follow their own governance. ROCm is not under any foundation. License: MIT for ROCm/ROCm ("Copyright (c) 2023 - 2026 Advanced Micro Devices, Inc."); other repos differ and their licenses are not verified.

Sponsors and maintainers: in the last 1000 commits of ROCm/ROCm (history truncated by a shallow clone) every top contributor is AMD (by @amd.com address or amd- handle), mostly documentation and release-note authors: Pratik Basyal 274, Daniel Su 259, Peter Park 253+74, Sam Wu 165+162, dependabot 141, amd-hsivasun 124, Joseph Macaranas 123. No non-AMD corporate maintainers were found.

Community stance on new ports: no written policy. Any new architecture port is effectively at AMD's discretion. A Debian maintainer reports AMD is happy to accept patches but tests only on amd64 ([debian-ai 2025/07](https://lists.debian.org/debian-ai/2025/07/msg00083.html), [2025/09](https://lists.debian.org/debian-ai/2025/09/msg00240.html), [2025/10](https://lists.debian.org/debian-ai/2025/10/msg00212.html), [2025/11](https://lists.debian.org/debian-ai/2025/11/msg00024.html)). Not verified: the contents of those Debian posts are not confirmed against the posts themselves [NEEDS VERIFICATION].

Coverage caveat: issue, PR and commit coverage for ROCm/ROCm is partial. Evidence comes from a shallow clone at commit 63fd8390bf645ae3c0c715537025137127f892e3 (2026-09-01), public web pages and distro indexes. Data not available: a complete issue, PR and commit history for ROCm/ROCm.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2023-04-03 | Earliest commit visible in the truncated clone (artifact of shallow history, not repo start) | local clone |
| 2023 | rccl#729 (closed 2023-04-17): hardcoded `defined(__aarch64__)` in gdrwrap.h prevents riscv64 target from compiling | ROCm/rccl issue [NEEDS VERIFICATION] |
| 2024-02-26 | ROCm/clr#61 closed: os_posix.cpp:321 currentStackInfo assertion on RISC-V | ROCm/clr issue [NEEDS VERIFICATION] |
| 2024-08-02 | Release notes commit 63d3dfd3 "6.2 release notes (#111)" adds LLVM "RISC-V backend" notes to CHANGELOG.md (LLVM compiler notes, not a ROCm port) | local git log |
| 2025-04 | Kernel patch "drm/amdkfd: enable kfd on RISCV systems" posted | [amd-gfx thread](https://lists.freedesktop.org/archives/amd-gfx/2025-April/123643.html) |
| 2025-06-17 | ROCm/clr#172 and ROCm/HIP#3806 closed (RISC-V "Memory critical error by agent node-1 ... Memory in use") | ROCm/clr and ROCm/HIP issues [NEEDS VERIFICATION] |
| 2025-08-30 | ROCm/clr#259 closed (segfault in simple hipcc vector test on RISC-V) | ROCm/clr issue [NEEDS VERIFICATION] |
| 2025-11-05 | Issue #5629 "RISC-V and multi-arch friendly ROCm" opened by mingyuan-xia | [issue #5629](https://github.com/ROCm/ROCm/issues/5629) |
| 2025-11-20 | langc23 reports ROCm 6.3.0 on RISC-V openEuler; PyTorch and vLLM ran on W7900 Pro and MI200 | issue #5629 |
| 2026-01-14 | AMD (tcgu-amd) asks whether the goal is an upstream merge, asks for a fork link, suggests Discussions | issue #5629 |
| 2026-01-21 | Issue #5629 closed as completed: requested action unclear, no reply | issue #5629 |
| 2026-09-15 | SiFive and AMD demo ROCm AI workloads with a RISC-V host CPU on SiFive BigSky; analysts call it an early probe | [HPCwire](https://www.hpcwire.com/aiwire/2026/09/15/sifive-and-amd-collaborate-to-optimize-amd-rocm-on-risc-v-datacenter-servers/) |
| 2026-09-24 | luhenry cross-references riseproject-dev/python-wheels commit "queue: park hip-python, no riscv64 ROCm HIP SDK anywhere" | issue #5629 |
| 2026-10-19 | ROCm/legacy-rocm-build archived; issue #5629 now resolves there | web page |

Key contributors (all out-of-tree): ISCAS (Chinese Academy of Sciences) ported ROCm 6.4.2 to UR-DP1000 (Milk-V Titan, Rongda M-ATX, EVB) and SG2044 and tested RX 7900 XT/XTX, W7900 Pro and MI200 GPUs; the RuyiSDK/RevyOS team ported ROCm 6.2.4 to SG2044 in a revyos-rocm GitHub org ([announcement](https://groups.google.com/a/groups.riscv.org/g/sw-dev/c/zo1FTPgbU9Y)); Fedora 42 is reported to ship the downstream port [NEEDS VERIFICATION]; Arch Linux RISC-V maintains patched builds. The issue co-signers were ISCAS, Shanghai Jiao Tong University, UltraRISC, Fedora and Milk-V.

Fully upstream: no. No riscv64 PR or commit was found in ROCm/ROCm, but this is unconfirmed (no full-text search of PRs and commits was possible); the PR list filtered for "riscv" shows 0 PRs [NEEDS VERIFICATION]. `git log -i --grep=riscv` on the shallow history printed no matches (depth not confirmed). Component repos (HIP, rocm-systems, llvm-project, TheRock, legacy-rocm-build, revyos-rocm) were not searched.

## 3. Upstream Support Tier

No formal tier policy exists: no PLATFORMS.md, SUPPORT.md, CODEOWNERS or tier file in ROCm/ROCm. Support is defined by AMD's compatibility matrix for AMD GPUs on x86-64 Linux and Windows; the matrix pages are not verified, so there is no direct quote about CPU architectures. Data not available: any AMD statement of riscv64 tier. Debian posts report AMD tests only on amd64.

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Official AMD support | Yes (compatibility matrix) | Data not available | No |
| CI in ROCm/ROCm | ubuntu-latest (docs only) | None | None |
| Release-blocking | Not applicable in this repo | Not applicable | No |
| Official binaries | Yes (AMD packages) | Data not available | None found |
| Distro packages | Ubuntu, Debian | Ubuntu 26.04 (rocm 7.1.0) | Arch Linux RISC-V only (patched, outdated) |

## 4. Technical Architecture and RISC-V-Specific Subsystems

ROCm/ROCm contains no architecture-specific source. A case-insensitive grep for riscv, risc-v, rvv, rv64, riscv64 and vfloat32m1_t over all 485 files matched only CHANGELOG.md (LLVM release-note text at lines 8211-8225 and 8408: Zfa 1.0, Zihintntl 1.0, Zk*/Zbb/Zbc intrinsics, default ABI ilp32f/lp64f, Zvk* extensions, XSfcie removal). These are upstream LLVM notes and do not indicate a ROCm RISC-V port. There are no `*.S` files, no arch/riscv directory, no JIT backend and no SIMD dispatch code in this repo.

Component ratings in this repo (riscv64): build scripts MISSING, Docker images MISSING, docs MISSING, CI MISSING. Hardcoded x86 items: tools/rocm-build/build_lightning.sh uses `RPMS/x86_64` (lines 699, 783, 1158, 1238, 1354); build_openmp_extras.sh (574, 664, 808); build_rocm-gdb.sh (337, 422) and `--enable-targets="x86_64-linux-gnu,amdgcn-amd-amdhsa"` (458); compute_utils.sh line 246 hardcodes `libclang_rt.asan-x86_64.so`.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Build/packaging scripts (tools/rocm-build) | x86_64 hardcoded | Data not available | Missing |
| Docker build images (ubuntu22/24) | amd64-only artifacts | Not confirmed | Missing |
| Host runtime, compiler, HIP, ROCR, libraries | Source in component repos, not scanned | Not scanned | Not assessed; out-of-tree ports exist |
| Kernel KFD | Supported | Supported | Available from Linux 6.16 per amd-gfx patch thread [NEEDS VERIFICATION] (patch text not verified) |

In TheRock (current build system), `compiler/pre_hook_amd-llvm.cmake` lines 71-86 skip libquadmath for hosts matching `ppc64le|riscv64` (flang runtime F128 math), `build_tools/hack/env_check/find_tools.py` maps `riscv64-linux-gnu` to "RISC-V 64", and `cmake/therock_features.cmake` normalizes only x86_64, aarch64 and ppc64le. This is incidental host handling, not a supported-build claim.

## 5. Build System, Cross-Compilation, and Toolchain

ROCm/ROCm has no riscv64 build instructions, toolchain file, Dockerfile, `-DUSE_X=OFF` flags or QEMU usage. Checked and absent: BUILDING.md, INSTALL, docs/building.md, docs/cross-compilation.md, cmake/riscv64.cmake, cmake/toolchain-riscv64.cmake, Dockerfile.riscv64. README.md has no RISC-V mention.

Documented build path: docs/install/build-from-source.rst points to [TheRock](https://github.com/ROCm/TheRock), covering ManyLinux x86_64, Ubuntu 24.04 and Windows 11 (VS 2022). The legacy packaging builder tools/rocm-build/docker/ubuntu24/Dockerfile (FROM ubuntu:noble) copies `install-prerequisities.sh`, while the file in the directory is named `install-prerequisites.sh`, so the Dockerfile as written would not find it. Both prerequisite scripts download x86_64/amd64-only artifacts (opam x86_64 binary, `aocl-linux-*_amd64.deb`, on ubuntu22 the MLNX_OFED x86_64 tarball), so they cannot run on riscv64.

Toolchain minimums and rationale: Data not available (none documented). Known build failures on riscv64: rccl#729 (2023, closed); Arch Linux RISC-V reports FTBFS for current ROCm versions (see section 8). Out-of-tree ports (ISCAS 6.4.2, RevyOS 6.2.4) describe removing x86-specific hardcoding; the repos were not inspected, so exact commands are unavailable.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Official ROCm stack | Yes | Data not available (Ubuntu ships rocm 7.1.0) | No official support |
| HIP runtime on host | Yes | Data not available | Ran but crashed in 2024-2025 issues (closed): clr#61, clr#172, clr#259, HIP#3806 [NEEDS VERIFICATION] |
| Kernel KFD | Yes | Yes | From Linux 6.16; a key patch reportedly not upstreamed [NEEDS VERIFICATION] |
| Compiler/host tools (rocm-cmake, comgr, hipify) | Yes | Yes | Present in Ubuntu 26.04 riscv64 index (see section 9) |
| GPU math libs (rocBLAS, MIOpen, etc.) | Yes | Yes (Ubuntu) | Not packaged in Ubuntu riscv64; Arch RISC-V has rocblas 7.2.4 patched |
| PyTorch/vLLM on GPU | Yes | Data not available | Reported on openEuler with ROCm 6.3.0 + W7900 Pro/MI200 (one commenter) [NEEDS VERIFICATION] |

Functional gaps: no official riscv64 path at all; official asset filenames of GitHub releases were not listable (2 assets per release shown, probably source archives; an inference). Performance gaps: Data not available; no ROCm-on-RISC-V benchmark was found. Security hardening gaps: Data not available. NaN and floating-point semantics issues: Data not available. Note that GPU kernels run on the GPU; RISC-V host vector extensions matter only for host-side code, which was not scanned.

## 7. CI/CD Infrastructure

ROCm/ROCm has exactly 3 workflows, all read in full at commit 63fd839:

- issue_retrieval.yml: `on: issues` (opened, edited), `ubuntu-latest`, adds issues to ROCm org project 6 via `harkgill-amd/rocm_issue_management@main`.
- linting.yml: push and pull_request on develop, main, `docs/*`, `roc**`; no runner of its own, calls `ROCm/rocm-docs-core/.github/workflows/linting.yml@develop` (documentation linting; the called workflow was not read).
- rtd-preview-link.yml: pull_request, `ubuntu-latest`, posts a Read the Docs preview link with `actions/github-script@v7`.

`grep -rniE 'riscv|risc-v|qemu|buildx'` over .github, .readthedocs.yaml and the repository tooling-config directories returned zero matches. No .gitlab-ci.yml, Jenkinsfile, .cirrus.yml, azure-pipelines, circleci, buildkite or .travis files exist. No build or test CI exists in this repo for any architecture. No RISE runner usage was found. UltraRISC offered boards for CI in issue #5629; nothing was merged. Not checked: component repo workflows (HIP, llvm-project, rocm-systems, TheRock) and AMD-internal CI.

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Build/test CI in ROCm/ROCm | None (docs only) | None | None |
| Runner | ubuntu-latest | None | None |
| QEMU / buildx | None | None | None |
| Hardware | GitHub-hosted | None | None (UltraRISC boards offered, unused) |

## 8. Distribution and Release Status

- AMD official: no riscv64 binary found. GitHub releases page shows ROCm 7.14.0 (Latest), 7.2.4 and 7.2.3, each with "2 assets"; filenames are not known, so release assets are not verified [NEEDS VERIFICATION].
- PyPI: [rocm](https://pypi.org/pypi/rocm/json) has one release, 0.1.0, sdist only, no wheel; this is not the AMD stack. The [RISE wheel index](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/rocm/) lists the same sdist (sha256 7699b847698b502e306e0e4264d44c0d56ad51720923be859c9eb54a23381643). No riscv64 wheels.
- Ubuntu 26.04 (resolute): per the [packages.ubuntu.com search](https://packages.ubuntu.com/search?keywords=ROCm&suite=resolute&searchon=names&section=all), the `rocm` metapackage (7.1.0-0ubuntu6) is amd64 and arm64 only; rocm-dev, rocminfo, librocm-core, librocm-smi, LLVM -rocm packages and torch-rocm are not on riscv64. The only ROCm-named riscv64 entry on that page is rocm-device-libs-17 (6.0+git20231212). A noble riscv64 build of [rocminfo 5.7.1-3build1](https://launchpad.net/ubuntu/noble/riscv64/rocminfo/5.7.1-3build1) was reported but not re-verified; the first 20 Launchpad entries show no riscv64.
- Discrepancy: the [ports.ubuntu.com riscv64 index](http://ports.ubuntu.com/ubuntu-ports/dists/resolute/universe/binary-riscv64/Packages.gz) lists libamd-comgr2, libamd-comgr-dev, hipify-clang, librocprim-dev, libhipcub-dev, librocthrust-dev, librocwmma-dev, librocalution-dev and rocm-cmake 7.1.1-0ubuntu1 for riscv64, while the packages.ubuntu.com page showed LLVM/hipcc -rocm packages as amd64 only. Both agree that the runtime and GPU math stack is absent on riscv64. Not verified: the comgr and hipify status is not cross-checked between the two sources [NEEDS VERIFICATION].
- Debian: [buildd.debian.org](https://buildd.debian.org/) for rocminfo says riscv64 is not in the maintainer's architecture list (Not-For-Us). Debian has rocminfo 7.2.4-1 in sid.
- Arch Linux RISC-V: per the [status page](https://archriscv.felixc.at/.status/status.htm), hip-runtime, rocminfo, rocm-hip-sdk, rocblas, hsa-rocr, rocm-cmake, rocm-opencl-runtime, hipblas, hipcub, hipsolver, hipsparse are at 7.2.4 versus upstream 10.2, rocm-llvm at 2:10.1-5 vs 2:10.2-1, rocm-smi-lib 7.2.0-2 vs 10.2-1. Each row is flagged DEP OUTDATED with an FTBFS log link, so newer builds fail. hip-runtime, rocblas, hsa-rocr, rocm-cmake, rocm-opencl-runtime and rocm-llvm are patched (patches in felixonmars/archriscv-packages). The repo databases were not read directly, so the installable set is unverified. Note: this contradicts the 2026-09-24 statement "no riscv64 ROCm HIP SDK anywhere" from the python-wheels commit; a downstream HIP stack exists at 7.2.4 in Arch RISC-V.
- Fedora: Fedora 42 reportedly ships the downstream port [NEEDS VERIFICATION]; not checked.

What a user must do today: install Arch Linux RISC-V and use its patched 7.2.4 packages, or build the ISCAS (6.4.2) or RevyOS (6.2.4) ports from source, with a kernel at Linux 6.16 or newer and a GPU on a PCIe-capable board. There is no AMD-supported path.

## 9. Dependencies

Evidence for the "riscv64 build/release" columns is mainly presence in the Ubuntu 26.04 riscv64 index (ports.ubuntu.com); builds were not verified by CI runs and tests are unknown unless noted.
| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| LLVM | critical runtime (ROCm fork, amdgcn codegen) | Upstream builds on riscv64 (Ubuntu llvm 1:21.1.6-71, llvm-22 present); ROCm fork not verified | Unknown | Ubuntu pkgs for upstream LLVM; ROCm fork not in Ubuntu riscv64; Arch rocm-llvm 2:10.1-5 | llvm/llvm-project has 832 "riscv64 is:issue" hits; see project-reports/llvm.md; ROCm/llvm-project: 0 riscv64 issues found [NEEDS VERIFICATION] |
| CMake | critical build | Not individually checked | Unknown | Data not available | Data not available |
| rocm-cmake | critical build | Arch-independent modules | Unknown | Yes (Ubuntu 7.1.1-0ubuntu1, Arch 7.2.4) | No issues found |
| ROCR-Runtime | critical runtime (HSA/KFD) | Unknown | Unknown | Absent in Ubuntu (libhsa-runtime64-1, libhsakmt-dev); Arch hsa-rocr 7.2.4 patched | ROCR-Runtime #89, #90 (2020, riscv64 mentioned incidentally) |
| ROCm CLR (HIP runtime) | critical runtime | hipcc-compiled program ran but failed | Unknown | Absent in Ubuntu; Arch hip-runtime 7.2.4 patched | clr#172, #259, #61, HIP#3806 all closed |
| rocm-device-libs | critical runtime | Yes (rocm-device-libs-17, 6.0+git20231212) | Unknown | Yes, old snapshot | Lags ROCm 7.2.0 |
| ROCm-CompilerSupport (comgr) | critical runtime | libamd-comgr2 in Ubuntu riscv64 index | Unknown | Package present | None found |
| zstd | critical runtime | libzstd-dev 1.5.7+dfsg-3 | Unknown | Yes (distro) | See project-reports/zstd.md; issue count not verified |
| zlib | critical runtime | zlib1g-dev 1:1.3.dfsg+really1.3.1-1ubuntu3 | Unknown | Yes | madler/zlib: 0 riscv64 issues; see project-reports/zlib.md |
| libdrm | critical runtime | libdrm-dev 2.4.131-1 | Unknown | Yes | In projects.yml without report |
| numactl | critical runtime | libnuma-dev 2.0.19-1build1 | Unknown | Yes | Not in projects.yml by that name |
| elfutils | critical runtime | libelf-dev, libdw-dev 0.194-4 | Unknown | Yes | See project-reports/elfutils.md |
| RCCL | optional runtime | rccl#729 (2023) blocked riscv64 compile; current state unknown | Unknown | Absent (only librccl-doc) | rccl#729 closed |
| Boost | optional runtime | libboost-dev 1.90.0.1ubuntu3 | Unknown | Yes | In projects.yml without report |
| SQLite | optional runtime (MIOpen perf DB) | libsqlite3-dev 3.46.1-9 | Unknown | Yes | See project-reports/sqlite.md |
| yaml-cpp | optional runtime | libyaml-cpp-dev 0.8.0+dfsg-9 | Unknown | Yes | In projects.yml without report |
| fmt | optional runtime | libfmt-dev 10.1.1+ds1-4build1 | Unknown | Yes | In projects.yml without report |
| msgpack | optional runtime | libmsgpack-dev 6.1.0-2 | Unknown | Yes | Data not available |
| OpenBLAS | optional test | libopenblas-dev 0.3.32+ds-5 | Unknown | Yes | See project-reports/openblas.md |
| googletest | optional test | Not individually checked | Unknown | Data not available | Data not available |

Indirect and component-level dependencies (also from the Ubuntu riscv64 index): HIPIFY (hipify-clang, hipify-perl), rocPRIM, hipCUB, rocThrust, rocWMMA, rocALUTION and hipBLAS-common are packaged; rocBLAS, rocSPARSE, rocFFT, rocRAND, rocSOLVER, hipBLAS, MIOpen, MIGraphX, composable_kernel and Tensile have no riscv64 binaries in Ubuntu (only -doc or -tests-data packages), consistent with GPU libraries not being built for riscv64 there. No riscv64 issues were found in ROCm/rocm-libraries, ROCm/MIOpen, ROCm/composable_kernel and ROCm/llvm-project, but this is not verified and is not evidence of absence [NEEDS VERIFICATION]. Also found on riscv64: Eigen 3.4.0-5, libffi 3.5.2-4, spdlog, libpciaccess 0.18.1-1ubuntu4. JIT/SIMD/numerics deep dive: the ROCm LLVM fork is the only JIT-like dependency (amdgcn code generation targets the GPU, not the host); host-side SIMD use in the libraries was not scanned. Data not available.

## 11. Known Bugs and Active Issues

Not verified: the issue details below are not confirmed against the full issue threads [NEEDS VERIFICATION]. Data not available: a complete list of open riscv64 issues in ROCm/ROCm; no open issue is known.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [ROCm#5629](https://github.com/ROCm/ROCm/issues/5629) | RISC-V and multi-arch friendly ROCm | Closed 2026-01-21 | High (blocks upstreaming) | Feature request, labels Feature Request, status: triage; 4 reactions; no linked PRs |
| ROCm/clr#259 | segfault in simple hipcc vector test on RISC-V | Closed 2025-08-30 | High | [NEEDS VERIFICATION] |
| ROCm/clr#172, ROCm/HIP#3806 | "Memory critical error by agent node-1 ... Memory in use" on RISC-V | Closed 2025-06-17 | High | Same symptom in both [NEEDS VERIFICATION] |
| ROCm/clr#61 | os_posix.cpp:321 currentStackInfo assertion | Closed 2024-02-26 | Medium | [NEEDS VERIFICATION] |
| ROCm/rccl#729 | `defined(__aarch64__)` in gdrwrap.h prevents riscv64 compile | Closed 2023-04-17 | Medium | [NEEDS VERIFICATION] |
| ROCm-device-libs version lag | rocm-device-libs-17 on riscv64 vs ROCm 7.2.0 | Open (state) | Medium | Ubuntu index |
| Arch RISC-V FTBFS | Current ROCm (10.2) builds fail on Arch RISC-V | Open | High | [status page](https://archriscv.felixc.at/.status/status.htm) |

Correctness bugs: none specifically identified. Data not available: NaN/floating-point and performance bug reports. The closed HIP runtime crashes are the only functional failures reported on riscv64 hosts.

## 12. Objections and Upstream Blockers

Stated objections: none explicit. AMD (tcgu-amd) asked in issue #5629 whether the goal is an upstream merge and for a fork link, then closed the issue because the requested action was unclear and nobody replied. No technical proposal, error message or fork link was posted in the issue; the OS, GPU and component form fields read "No response".

Technical blockers: AMD tests only on amd64 (Debian posts); x86-specific hardcoding in build scripts that the ISCAS port removed; a key kernel patch for riscv64 reportedly not upstreamed [NEEDS VERIFICATION]; Arch RISC-V builds of newer versions fail. Organizational blockers: AMD leads and appoints maintainers; no tier policy; AMD is not a RISE member (the [RISE members page](https://riseproject.dev/members/) lists Premier: Alibaba Damo, Google, MediaTek, NVIDIA, Qualcomm, Red Hat, SiFive, Tenstorrent). No RISE blog post, repo, runner use or funded work for ROCm was found, though individual post bodies were not read.

Acceptance probability: not quantifiable from the evidence. Positive signals: AMD accepts patches, the SiFive and AMD demo of 2026-09-15 (an early probe, per analysts), and UltraRISC's CI board offer. Negative signal: the only formal request was closed without action.

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** distro

Justification: ROCm/ROCm is a manifest and docs meta-repo whose only 3 workflows (issue_retrieval, linting, rtd-preview-link) run on x86_64 ubuntu-latest with no riscv64, QEMU or multi-arch job ([ROCm/ROCm checkout at 63fd839](https://github.com/ROCm/ROCm)). The only riscv64 binaries are downstream: Arch Linux RISC-V ships patched, outdated builds (hip-runtime, rocblas, hsa-rocr at 7.2.4 vs upstream 10.2, newer builds FTBFS; [status page](https://archriscv.felixc.at/.status/status.htm)), so the patched distribution floor gives orange; Debian excludes riscv64 and Ubuntu 26.04 has no riscv64 rocm stack. AMD said it tests only on amd64 but accepts patches, and the RISC-V port request [#5629](https://github.com/ROCm/ROCm/issues/5629) was closed 2026-01-21 with no upstream proposal. This is not red because nothing is confirmed unresolved-broken. Issue and PR coverage is partial (full history and GitHub release asset names not verified), so confidence is medium.

Pending work that could change the grade:

- Issue #5629 (ISCAS, UltraRISC, Fedora, Milk-V, Shanghai Jiao Tong University; UltraRISC offered CI boards) was closed 2026-01-21 for lack of a concrete upstream proposal and could be reopened.
- ISCAS ported 6.4.2 and RuyiSDK/RevyOS ported 6.2.4 (revyos-rocm org), with upstreaming only planned.
- Kernel KFD enabled for riscv in Linux 6.16, though a key patch is reportedly not upstreamed.
- SiFive and AMD demoed ROCm on a RISC-V host on 2026-09-15 (an early probe, not production support).
- RISE has no ROCm involvement, and AMD is not a RISE member.
- Unchecked: the ROCm/TheRock, legacy-rocm-build and component repos; the ROCm/clr#172, #259 and ROCm/HIP#3806 riscv crash issues are closed.

## 14. Investment Analysis

RISE check: no RISE blog post, repo, runner use or funded work for ROCm was found (the RISE blog and homepage have 0 "rocm" mentions; the wheel builder lists no rocm, hip or amd packages; riseproject-dev has 34 incidental mentions in sw-ecosystem, python-wheels and porting-agent, not examined in detail [NEEDS VERIFICATION]). No existing RISE work is therefore deducted. The figures below are planning estimates by the author, not derived from measured data.

### 14.1 Functional Enablement

Reduce the downstream patch set (Arch RISC-V patches, ISCAS 6.4.2 and RevyOS 6.2.4 ports) into upstream PRs against the component repos (HIP/CLR, ROCR, rocm-systems, llvm-project, TheRock). First step: inventory the patches, since none were inspected here. Re-open the upstream conversation with AMD with a concrete proposal and fork link, which issue #5629 lacked.

### 14.2 Performance Optimization

Data not available: no benchmark or host-side hotspot data exists. Host-side performance is likely secondary to GPU performance; defer until functional upstream support exists.

### 14.3 CI/CD Infrastructure

No riscv64 CI exists in any checked repo. Use UltraRISC board offer or RISE runners for a riscv64 build-and-smoke job (hipcc vector test, matching the failure in clr#259) in the component repos. This requires AMD maintainer agreement.

### 14.4 Ecosystem Enablement

Downstream consumers (PyTorch, vLLM, hip-python) are blocked on a riscv64 HIP SDK; the python-wheels queue parked hip-python for this reason. Enable the Arch/ISCAS stack as a test bed for those wheels once the runtime is stable.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Inventory and rebase ISCAS 6.4.2 / RevyOS 6.2.4 / Arch patches onto current ROCm | 6 | RISC-V vendors + ISCAS | Critical |
| Functional | Upstream HIP/CLR, ROCR, build-script riscv64 fixes (x86_64 hardcoding) to AMD repos | 12 | Community with AMD maintainers | High |
| Functional | Fix FTBFS of current ROCm versions on Arch RISC-V (7.2.4 vs 10.2 gap) | 6 | Distro maintainers | High |
| Functional | Confirm KFD kernel patch status on riscv64 (upstream key patch) | 2 | Kernel team | Medium |
| CI/CD | riscv64 build and smoke-test job in a component repo, using UltraRISC boards or RISE runners | 4 | Community + AMD | High |
| Performance | Host-side profiling after functional support | 8 | TBD | Low |
| Ecosystem | Unblock hip-python and GPU wheels on riscv64 | 4 | RISE wheel builder team | Medium |

## 15. References

- [ROCm documentation](https://rocm.docs.amd.com/)
- [ROCm/ROCm repository](https://github.com/ROCm/ROCm)
- [ROCm/ROCm issue #5629](https://github.com/ROCm/ROCm/issues/5629)
- [TheRock GOVERNANCE.md](https://github.com/ROCm/TheRock/blob/main/GOVERNANCE.md)
- [TheRock repository](https://github.com/ROCm/TheRock)
- [debian-ai 2025/07 msg00083](https://lists.debian.org/debian-ai/2025/07/msg00083.html)
- [debian-ai 2025/09 msg00240](https://lists.debian.org/debian-ai/2025/09/msg00240.html)
- [debian-ai 2025/10 msg00212](https://lists.debian.org/debian-ai/2025/10/msg00212.html)
- [debian-ai 2025/11 msg00024](https://lists.debian.org/debian-ai/2025/11/msg00024.html)
- [amd-gfx: enable kfd on RISCV systems](https://lists.freedesktop.org/archives/amd-gfx/2025-April/123643.html)
- [RuyiSDK/RevyOS ROCm 6.2.4 port announcement](https://groups.google.com/a/groups.riscv.org/g/sw-dev/c/zo1FTPgbU9Y)
- [HPCwire: SiFive and AMD ROCm on RISC-V](https://www.hpcwire.com/aiwire/2026/09/15/sifive-and-amd-collaborate-to-optimize-amd-rocm-on-risc-v-datacenter-servers/)
- [SemiWiki: SiFive and AMD bring ROCm to RISC-V](https://semiwiki.com/ip/sifive/374137-sifive-and-amd-bring-rocm-to-risc-v-datacenter-servers-and-why-it-matters/)
- [EE Times Asia: SiFive and AMD ROCm demo](https://www.eetasia.com/sifive-amd-demonstrate-rocm-ai-workloads-on-risc-v-datacenter-platform/)
- [Futurum Group article](https://futurumgroup.com/?p=95637)
- [PyPI rocm JSON](https://pypi.org/pypi/rocm/json)
- [RISE GitLab PyPI index for rocm](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/rocm/)
- [Ubuntu resolute ROCm package search](https://packages.ubuntu.com/search?keywords=ROCm&suite=resolute&searchon=names&section=all)
- [Ubuntu ports resolute riscv64 universe index](http://ports.ubuntu.com/ubuntu-ports/dists/resolute/universe/binary-riscv64/Packages.gz)
- [Launchpad noble riscv64 rocminfo 5.7.1-3build1](https://launchpad.net/ubuntu/noble/riscv64/rocminfo/5.7.1-3build1)
- [Debian build status](https://buildd.debian.org/)
- [Arch Linux RISC-V status page](https://archriscv.felixc.at/.status/status.htm)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog](https://riseproject.dev/blog/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
