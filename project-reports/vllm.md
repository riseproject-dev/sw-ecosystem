---
title: vLLM
parent: Project Reports
color: orange
dependencies:
  - name: PyTorch
    relation: runtime-dependency
    criticality: critical
  - name: NumPy
    relation: runtime-dependency
    criticality: critical
  - name: oneDNN
    relation: runtime-dependency
    criticality: critical
  - name: tokenizers
    relation: runtime-dependency
    criticality: critical
  - name: safetensors
    relation: runtime-dependency
    criticality: critical
  - name: HuggingFace Transformers
    relation: runtime-dependency
    criticality: critical
  - name: sentencepiece
    relation: runtime-dependency
    criticality: critical
  - name: tiktoken
    relation: runtime-dependency
    criticality: critical
  - name: Python
    relation: runtime-dependency
    criticality: critical
  - name: OpenMP
    relation: runtime-dependency
    criticality: critical
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: LLVM
    relation: build-dependency
    criticality: optional
  - name: msgspec
    relation: runtime-dependency
    criticality: optional
  - name: BLAKE3
    relation: runtime-dependency
    criticality: optional
  - name: outlines-core
    relation: runtime-dependency
    criticality: optional
  - name: numba
    relation: runtime-dependency
    criticality: optional
  - name: torchaudio
    relation: runtime-dependency
    criticality: optional
  - name: torchvision
    relation: runtime-dependency
    criticality: optional
  - name: Protocol Buffers
    relation: runtime-dependency
    criticality: optional
  - name: OpenCV
    relation: runtime-dependency
    criticality: optional
  - name: Ray
    relation: runtime-dependency
    criticality: optional
  - name: xgrammar
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="vllm" %}

# vLLM

**Author:** Ludovic Henry ([@luhenry](https://github.com/luhenry))<br/>
**Date:** 2026-12-08<br/>
**Readiness:** orange<br/>
**Scope:** RISC-V (riscv64/linux) support status for vLLM<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

[vLLM](https://www.vllm.ai/) is a high-throughput LLM inference and serving engine originally created at UC Berkeley. It entered LF AI & Data Foundation incubation in October 2024 and was accepted into the PyTorch Foundation (Linux Foundation umbrella) on May 7, 2025 ([PyTorch Foundation announcement](https://pytorch.org/blog/press-release-pytorch-foundation-expands-welcomes-projects-vllm-deepspeed/)). The project is licensed under Apache License 2.0. The latest release is [v0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (2026-12-08).

Governance is informal and meritocratic ("Committer status belongs to individuals, not companies"), documented in [docs/governance/process.md](https://github.com/vllm-project/vllm/blob/main/docs/governance/process.md) and [docs/governance/committers.md](https://github.com/vllm-project/vllm/blob/main/docs/governance/committers.md). It consists of 5 Lead Maintainers (Woosuk Kwon, Zhuohan Li, Simon Mo, Kaichao You, Robert Shaw), 11 Core Maintainers / Project Leads serving as the Linux Foundation Technical Steering Committee, and approximately 62 active committers and area owners. Technical coordination happens through `#sig-*` and `#feat-*` Slack working groups (including `#sig-cpu`) alongside an informal Advisory Board.

Official sponsors listed on [vllm.ai](https://www.vllm.ai/) include cash donors (a16z, Sequoia Capital, Skywork AI, ZhenFund), compute donors (Alibaba Cloud, AMD, Anyscale, AWS, Crusoe Cloud, Google Cloud, IBM, Intel, Lambda Lab, Nebius, Novita AI, NVIDIA, Red Hat, Roblox, RunPod, UC Berkeley), and Slack sponsor Inferact. Active corporate maintainers include Red Hat, AMD, Intel, NVIDIA, IBM, Google, and Huawei/Ascend. Neither vLLM nor the PyTorch Foundation is a RISE member ([riseproject.dev/members](https://riseproject.dev/members/)), though several vLLM sponsors (NVIDIA, Google, Red Hat, Alibaba/DAMO) and RISC-V port contributors (ZTE Corporation, ISCAS) are RISE members.

The community stance on new hardware ports is welcoming and pragmatic: Design Value #3 prioritizes wide hardware coverage. New accelerators are directed to the out-of-tree Hardware Plugin architecture ([docs/design/plugin_system.md](https://github.com/vllm-project/vllm/blob/main/docs/design/plugin_system.md)), while new CPU architectures such as RISC-V are accepted in-tree under `#sig-cpu` when backed by sustained contributor maintenance. Intel CPU backend maintainer Jiang Li (`@bigPYJ1151`) has served as the primary reviewer and merger for RISC-V CPU backend PRs.

## 2. Port History and Upstreaming Timeline

There is no active master tracking issue for `riscv64` in `vllm-project/vllm`. Earlier tracking issues ([#8996](https://github.com/vllm-project/vllm/issues/8996) and [#19611](https://github.com/vllm-project/vllm/issues/19611)) were closed as stale, and the port landed through individual CPU backend PRs.

| Date | Event | Source |
| :--- | :--- | :--- |
| 2024-10-01 | First RISC-V support inquiry opened; maintainer `@mgoin` notes support should be straightforward once PyTorch supports RISC-V (closed stale 2025-01-31) | [Issue #8996](https://github.com/vllm-project/vllm/issues/8996) |
| 2025-06-13 | RISC-V CPU vendor proposes 4-milestone roadmap (shims, scalar, RVV, CI); closed stale 2025-10-25 | [Issue #19611](https://github.com/vllm-project/vllm/issues/19611) |
| 2025-09-25 | First RISC-V commit merged (`1e9a77e`): scalar CPU backend and `CpuArchEnum.RISCV` (shipped in `v0.11.0`, 2025-10-02) | [PR #22112](https://github.com/vllm-project/vllm/pull/22112) |
| 2025-09-30 | Guarded unconditional IPEX imports and disabled `chunked_prefill` on RISC-V, resolving [Issue #25737](https://github.com/vllm-project/vllm/issues/25737) (shipped in `v0.11.0`) | [PR #25816](https://github.com/vllm-project/vllm/pull/25816) |
| 2025-10-13 | Disabled `torch.compile` on RISC-V | [PR #26693](https://github.com/vllm-project/vllm/pull/26693) |
| 2026-03-11 | Merged RVV 1.0 CPU backend (`cpu_types_riscv.hpp`) and CMake flags, superseding [#20292](https://github.com/vllm-project/vllm/pull/20292), [#32405](https://github.com/vllm-project/vllm/pull/32405), and [#36538](https://github.com/vllm-project/vllm/pull/36538) (shipped in `v0.18.0`, 2026-03-20) | [PR #36578](https://github.com/vllm-project/vllm/pull/36578) |
| 2026-04-20 | Added compile-time multi-VLEN dispatch (`-DVLLM_RVV_VLEN=128\|256\|0`), fixing segfaults on VLEN=256 hardware (shipped in `v0.20.0`, 2026-04-27) | [PR #39478](https://github.com/vllm-project/vllm/pull/39478) |
| 2026-04-24 | Registered RISC-V in `vllm/platforms/__init__.py` and fixed `lscpu -J` parsing | [PR #40427](https://github.com/vllm-project/vllm/pull/40427) |
| 2026-05-06 | Auto-bound OMP threads on RISC-V and hardened `nobind` path | [PR #40569](https://github.com/vllm-project/vllm/pull/40569) |
| 2026-05-15 | Added RVV-optimized attention kernels (`cpu_attn_rvv.hpp`) for VLEN=128 (shipped in `v0.21.0` or `v0.22.0`) | [PR #40119](https://github.com/vllm-project/vllm/pull/40119) |
| 2026-05-21 | Extended RVV attention kernels to VLEN=256 (shipped in `v0.22.0`, 2026-05-29) | [PR #42943](https://github.com/vllm-project/vllm/pull/42943) |
| 2026-06-01 | Added RVV `cpu_types` helpers for WNA16/GPTQ dequantization (shipped in `v0.23.0`, 2026-06-15) | [PR #42730](https://github.com/vllm-project/vllm/pull/42730) |
| 2026-06-11 | Enabled oneDNN W8A8 INT8 under `__riscv_v` (shipped in `v0.23.0`) | [PR #44478](https://github.com/vllm-project/vllm/pull/44478) |
| 2026-06-18 | Fixed RVV VLEN=128 detection on hardware omitting `zvl` flags in `/proc/cpuinfo` | [PR #43179](https://github.com/vllm-project/vllm/pull/43179) |
| 2026-06-25 | Added RVV path for W4A8 INT4 GEMM (`int4_scaled_mm_cpu`) | [PR #45269](https://github.com/vllm-project/vllm/pull/45269) |
| 2026-07-06 | Fixed VLEN=256 detection/clamping and reduced LMUL pressure in INT4 LUT dequantization | [PR #47532](https://github.com/vllm-project/vllm/pull/47532), [PR #47538](https://github.com/vllm-project/vllm/pull/47538) |
| 2026-09-21 | RISE published first patched `vllm 0.29.0+cpu` `manylinux_2_39_riscv64` wheel on [pypi.riseproject.dev](https://pypi.riseproject.dev/packages/), followed by `0.30.0` on 2026-09-24 | [RISE blog](https://riseproject.dev/2026/11/23/python-on-risc-v-1500-packages-and-counting/) |

Key contributors and organizations: ZTE Corporation (`@langc23`, initial scalar backend), ISCAS (`@lyd1992`, `@I3eg1nner`, RVV attention kernels, platform/OMP/detection fixes), Nankai University (`@velonica0`, multi-VLEN dispatch, VLEN=256 attention, WNA16/GPTQ, oneDNN INT8), Intel (`@bigPYJ1151`, primary reviewer and co-author), plus `@typer-J`, `@ihb2032`, and `@Wcy1023n`.

The port is not yet fully upstream. Core scalar and RVV CPU backend code is merged in `vllm-project/vllm`, but packaging markers ([PR #36981](https://github.com/vllm-project/vllm/pull/36981)), chunked prefill and prefix caching ([PR #62184](https://github.com/vllm-project/vllm/pull/62184)), OpenMP runtime preload ([PR #64080](https://github.com/vllm-project/vllm/pull/64080)), RVV rounding/edge-case fixes ([#52934](https://github.com/vllm-project/vllm/pull/52934), [#53069](https://github.com/vllm-project/vllm/pull/53069), [#64078](https://github.com/vllm-project/vllm/pull/64078), [#64079](https://github.com/vllm-project/vllm/pull/64079)), and CI/wheel publishing remain unmerged or downstream-only. RISE's [python-wheels](https://github.com/riseproject-dev/python-wheels) repository carries versioned patches (such as `0002-cpu-probe-the-torch-openblas-for-sbgemm.patch`) to build and ship `riscv64` wheels.

## 3. Upstream Support Tier

vLLM has no formal Tier 1/2/3 hardware policy (no `PLATFORMS.md` or `SUPPORT.md` exists). Instead, it distinguishes between in-tree platforms ([vllm/platforms/interface.py](https://github.com/vllm-project/vllm/blob/main/vllm/platforms/interface.py)) and out-of-tree Hardware Plugins (`PlatformEnum.OOT`). RISC-V is an in-tree CPU architecture (`CpuArchEnum.RISCV`), structurally alongside `X86`, `ARM`, `POWERPC`, and `S390X`. In practice, it sits below `amd64` and `arm64` because it lacks upstream CI, release-blocking tests, official wheels, dedicated installation documentation, and an official Dockerfile.

| Dimension | amd64 (x86_64) | arm64 (aarch64) | riscv64 |
| :--- | :--- | :--- | :--- |
| In-tree CPU backend | Yes | Yes | Yes |
| Upstream CI coverage | Yes (GitHub Actions + Buildkite) | Yes (Buildkite CPU/CUDA; macOS Apple Silicon smoke test) | No (0 references in `.github/workflows` or `.buildkite`) |
| Release-blocking tests | Yes | Yes | No |
| Official PyPI / GitHub Releases wheels | Yes (`manylinux_2_28` / `2_39`) | Yes (`manylinux_2_28` / `2_39`) | No (RISE downstream wheels only) |
| Official Dockerfile | Yes (`docker/Dockerfile.cpu`) | Yes (`docker/Dockerfile.cpu`) | No |
| Dedicated install docs | Yes (`cpu.x86.inc.md`) | Yes (`cpu.arm.inc.md`) | No (env var mention only in `cpu.md`) |

## 4. Technical Architecture and RISC-V-Specific Subsystems

All RISC-V support resides in the CPU backend (`csrc/cpu/` and `vllm/platforms/`). There is no `arch/riscv/` directory, no `.S` assembly files, and no RISC-V JIT backend (Triton CPU is restricted to `x86_64`, and `torch.compile` is disabled on RISC-V).

**ISA extensions used** (verified at commit `70d00f8b312e253093c9dfde9c6d8d389e97b462`):
- **RVV 1.0** (`__riscv_v` / `__riscv_vector`, `zvl128b`, `zvl256b`): core vector primitives, attention, micro-GEMM, and W4A8 INT4 GEMM.
- **`Zvfh` / `Zvfhmin`** (`__riscv_zvfh`, `zvfhmin`): FP16 vector arithmetic and conversions, with FP32 fallback.
- **`Zvfbfmin`** (`__riscv_zvfbfmin`, `zvfbfmin`): BF16 vector conversions, with FP32 fallback and `VLLM_CPU_RVV_BF16=1` override for kernels that omit `zvfbfmin` from `/proc/cpuinfo`.
- **`Zihintpause`**: `__riscv_pause()` in `cpu_arch_macros.h` for `FAST_SPINNING`.
- **Absent:** No `Zba`, `Zbb`, `Zbc`, `Zbs`, or `Zfh` scalar/bitmanip intrinsics.

**Core RISC-V implementation files:**
- [csrc/cpu/cpu_types_riscv.hpp](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/cpu_types_riscv.hpp), [cpu_types_riscv_defs.hpp](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/cpu_types_riscv_defs.hpp), and [cpu_types_riscv_impl.hpp](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/cpu_types_riscv_impl.hpp) (1,034 lines): C++ RVV intrinsics (`<riscv_vector.h>`), VLEN-agnostic LMUL macros for VLEN=128 and VLEN=256, vector wrappers (`FP32Vec4/8/16`, `FP16Vec8/16`, `BF16Vec8/16/32`, `INT32Vec16`), and dead-code FP8 constructor stubs.
- [csrc/cpu/cpu_attn_rvv.hpp](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/cpu_attn_rvv.hpp): `AttentionImpl<ISA::RVV, ...>` paged/KV-cache attention using Mx8 tiled GEMM (`vfmacc_vf`, K-unroll-by-4) for head dims divisible by 32; FP8 KV cache is not supported.
- [csrc/cpu/micro_gemm/cpu_micro_gemm_rvv.hpp](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/micro_gemm/cpu_micro_gemm_rvv.hpp) and [csrc/cpu/cpu_wna16.cpp](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/cpu_wna16.cpp): RVV micro-GEMM for WNA16/GPTQ quantized linear layers.
- [csrc/cpu/sgl-kernels/gemm_int4.cpp](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/sgl-kernels/gemm_int4.cpp) and [vec.h](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/sgl-kernels/vec.h): RVV W4A8 INT4 GEMM (`load_uint4_as_int8_rvv`).
- [csrc/cpu/generate_cpu_attn_dispatch.py](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/generate_cpu_attn_dispatch.py), [cpu_attn.cpp](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/cpu_attn.cpp), [cpu_attn_impl.hpp](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/cpu_attn_impl.hpp), [utils.hpp](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/utils.hpp), and [torch_bindings.cpp](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/csrc/cpu/torch_bindings.cpp): ISA dispatch (`ISA::RVV = 5`, `cpu_attn_has_isa("rvv")`).
- [vllm/platforms/interface.py](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/vllm/platforms/interface.py), [cpu.py](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/vllm/platforms/cpu.py), [vllm/v1/attention/backends/cpu_attn.py](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/vllm/v1/attention/backends/cpu_attn.py), and [vllm/model_executor/kernels/linear/mixed_precision/cpu.py](https://github.com/vllm-project/vllm/blob/70d00f8b312e253093c9dfde9c6d8d389e97b462/vllm/model_executor/kernels/linear/mixed_precision/cpu.py): runtime platform detection, supported dtypes (`[bfloat16, float16, float32]`), RVV ISA selection, and W4A8 enablement.

| Component | amd64 (x86_64) | arm64 (aarch64) | riscv64 |
| :--- | :--- | :--- | :--- |
| Vector primitives (`cpu_types_*.hpp`) | AVX2 / AVX-512 / AMX intrinsics | NEON / SVE intrinsics | RVV 1.0 intrinsics (VLEN=128/256) + scalar fallback |
| CPU attention kernels | AMX + VEC | NEON | RVV 1.0 (`cpu_attn_rvv.hpp`, VLEN=128/256; no FP8 KV) |
| WNA16 / GPTQ micro-GEMM | AVX-512 / AMX | Partial | RVV 1.0 (`cpu_micro_gemm_rvv.hpp`) |
| W4A8 INT4 GEMM | AVX-512 / AMX | NEON | RVV 1.0 (`gemm_int4.cpp`) |
| oneDNN W8A8 INT8 | Yes | No | Yes (when RVV FP16/BF16 enabled) |
| JIT / Triton CPU | `triton-cpu` + `torch.compile` | No Triton | Missing (`triton-cpu` x86-only; `torch.compile` disabled) |

## 5. Build System, Cross-Compilation, and Toolchain

All RISC-V build logic lives in [cmake/cpu_extension.cmake](https://github.com/vllm-project/vllm/blob/main/cmake/cpu_extension.cmake) (`CMakeLists.txt` delegates `-DVLLM_TARGET_DEVICE=cpu` to it). No `cmake/toolchain-riscv64.cmake`, `Dockerfile.riscv64`, or QEMU build documentation exists in `vllm-project/vllm` (the only QEMU docs in the repository cover `linux/arm64` via `docker buildx`).

**Build commands:**

```bash
# Native riscv64 via pip (auto-detects VLEN from /proc/cpuinfo):
VLLM_TARGET_DEVICE=cpu pip install --no-build-isolation -e .

# Explicit VLEN (required when cross-compiling or when /proc/cpuinfo lacks zvl<N>b):
VLLM_TARGET_DEVICE=cpu CMAKE_ARGS="-DVLLM_RVV_VLEN=128" pip install --no-build-isolation -e .
VLLM_TARGET_DEVICE=cpu CMAKE_ARGS="-DVLLM_RVV_VLEN=256" pip install --no-build-isolation -e .
VLLM_TARGET_DEVICE=cpu CMAKE_ARGS="-DVLLM_RVV_VLEN=0" pip install --no-build-isolation -e .

# Override BF16 detection (e.g., Bianbu kernel on SpacemiT X100 omitting zvfbfmin):
VLLM_TARGET_DEVICE=cpu VLLM_CPU_RVV_BF16=1 CMAKE_ARGS="-DVLLM_RVV_VLEN=256" pip install --no-build-isolation -e .
```

Direct CMake invocation:

```bash
mkdir build && cd build
cmake -G Ninja -DVLLM_TARGET_DEVICE=cpu -DVLLM_PYTHON_EXECUTABLE=$(which python3) \
  -DCMAKE_INSTALL_PREFIX=.. [-DVLLM_RVV_VLEN=128|256|0] ..
cmake --build . --target install
```

**Automatic compiler flag selection (`cmake/cpu_extension.cmake` lines 243-305):**

| Condition | Compiler Flags |
| :--- | :--- |
| RVV + BF16 (`zvfbfmin` or `VLLM_CPU_RVV_BF16=1`) | `-march=rv64gcv_zvfh_zfbfmin_zvfbfmin_zvl${VLLM_RVV_VLEN}b -mrvv-vector-bits=zvl -mabi=lp64d` |
| RVV + FP16 only (`zvfhmin`) | `-march=rv64gcv_zvfh_zvl${VLLM_RVV_VLEN}b -mrvv-vector-bits=zvl -mabi=lp64d` |
| Scalar fallback (`VLLM_RVV_VLEN=0` or no RVV FP16/BF16) | `-march=rv64gc` |

If `/proc/cpuinfo` reports `zvl512b` or `zvl1024b`, CMake warns and clamps `VLLM_RVV_VLEN` to `256`. During cross-compilation (`CMAKE_CROSSCOMPILING`), `/proc/cpuinfo` detection is skipped and CMake fails with `FATAL_ERROR` if RVV FP16/BF16 is enabled without an explicit `-DVLLM_RVV_VLEN=128` or `256`. `USE_ONEDNN` is enabled automatically when `RVV_FP16_FOUND` or `RVV_BF16_FOUND` is ON, fetching `oneapi-src/oneDNN` tag `v3.13` via `FetchContent` (overridable with `FETCHCONTENT_SOURCE_DIR_ONEDNN`).

**Required toolchain and dependencies:**
- **CMake:** `>= 3.26` (`CMakeLists.txt:1`; `requirements/build/cpu.txt` specifies `cmake>=3.26.1`).
- **C++ compiler:** C++20 required (`CMAKE_CXX_STANDARD 20`). **GCC >= 11.3** is enforced by `FATAL_ERROR` in `CMakeLists.txt:21-26` because PyTorch's C++20 headers require full C++20 support ([pytorch#167929](https://github.com/pytorch/pytorch/pull/167929)). No explicit Clang minimum version is enforced, though C++20 and RVV `-march=rv64gcv_zvfh...` / `-mrvv-vector-bits=zvl` support are required.
- **Python:** `3.11` to `3.14` (`CMakeLists.txt:48`).
- **PyTorch & OpenMP:** `requirements/cpu.txt` pins `torch==2.14.0` on `riscv64` and excludes `torchaudio`, `torchvision`, and `torchcodec`. Because riscv64 PyTorch builds typically lack vendored `torch.libs/libgomp`, CMake falls back to system `libgomp` (`cmake/cpu_extension.cmake:38-55`).

**Known build failures:**
- **Unresolved `sbgemm_` symbol:** Linking `_C.abi3.so` against the RISE PyTorch wheel's OpenBLAS fails at import when `VLLM_HAS_OPENBLAS` is defined because that OpenBLAS exports `sgemm_` but not `sbgemm_` ([OpenSolvers K3 notes](https://www.opensolvers.com/apps/vllm.html); patched downstream in `riseproject-dev/python-wheels`).
- **Missing riscv64 dependency wheels:** `pip install` fails on `riscv64` for `numba`, `outlines_core`, `opencv-python-headless`, and `mistral_common[image]` without platform markers (addressed by open [PR #36981](https://github.com/vllm-project/vllm/pull/36981)).
- **Missing `zvl<N>b` in `/proc/cpuinfo`:** Configure exits with `FATAL_ERROR` unless `-DVLLM_RVV_VLEN=128|256|0` is passed explicitly.


## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 (x86) | arm64 | riscv64 |
| --- | --- | --- | --- |
| FP32 / FP16 inference | Yes | Yes | Yes |
| BF16 inference | Yes | Yes | Yes (native Zvfbfmin or FP32 fallback) |
| FP8 KV cache | Yes (AVX-512/AMX) | No | No |
| Chunked prefill and prefix caching | Yes | No | No (open [PR #62184](https://github.com/vllm-project/vllm/pull/62184)) |
| SIMD attention kernels | Yes (AMX+VEC) | Yes (NEON) | Yes (RVV, VLEN=128 and VLEN=256) |
| WNA16 / GPTQ quantization | Yes | Partial | Yes (RVV `vrgather`, [PR #42730](https://github.com/vllm-project/vllm/pull/42730)) |
| W4A8 INT4 GEMM | Yes | Data not available | Yes (RVV, [PR #45269](https://github.com/vllm-project/vllm/pull/45269)) |
| oneDNN W8A8 INT8 | Yes | No | Yes ([PR #44478](https://github.com/vllm-project/vllm/pull/44478)) |
| OMP thread auto-binding | Yes | Yes | Yes ([PR #40569](https://github.com/vllm-project/vllm/pull/40569)) |
| tcmalloc bundling | Yes | Yes | No |
| libgomp LD_PRELOAD | Yes | Yes | No (open [PR #64080](https://github.com/vllm-project/vllm/pull/64080)) |
| Structured output (`xgrammar`, `llguidance`) | Yes | Yes | No (excluded in `requirements/common.txt`) |
| N-gram speculative decoding (`numba`) | Yes | Yes | No (Numba JIT aborts on `R_RISCV_SET8`) |
| Multimodal (`torchaudio`, `torchvision`, `torchcodec`) | Yes | Yes | No (excluded in `requirements/cpu.txt`) |
| Upstream PyPI / GitHub Release wheel | Yes | Yes | No (RISE downstream wheel only) |
| Official Dockerfile | Yes | Yes | No |

### Functional Gaps

- **FP8 KV cache:** Architecturally absent on riscv64 (`CPU_ATTN_DISPATCH` sets `fp8=False`; FP8 constructors in `cpu_types_riscv_impl.hpp` are stubs).
- **Chunked prefill and prefix caching:** Disabled on `riscv64` in upstream `main`; open [PR #62184](https://github.com/vllm-project/vllm/pull/62184) proposes re-enabling both.
- **Structured output and CLI startup:** `xgrammar` and `llguidance` are excluded on `riscv64` in `requirements/common.txt`. Missing `xgrammar` prevents the `vllm` CLI from starting, though `from vllm import LLM` works ([OpenSolvers K3 notes](https://www.opensolvers.com/apps/vllm.html)) [NEEDS VERIFICATION]. Open [PR #36981](https://github.com/vllm-project/vllm/pull/36981) defers `GuidanceBackend`/`XgrammarBackend` imports and platform-gates dependencies without `riscv64` wheels.
- **Multimodal and speculative decoding:** `torchaudio`, `torchvision`, and `torchcodec` are excluded in `requirements/cpu.txt`, disabling audio/video models. Numba JIT aborts on unimplemented relocation `R_RISCV_SET8`, breaking N-gram speculative decoding ([OpenSolvers K3 notes](https://www.opensolvers.com/apps/vllm.html)) [NEEDS VERIFICATION].
- **Memory and runtime bundling:** `should_bundle_tcmalloc()` in `setup.py` excludes `riscv64`, and bundled OpenMP preload is not yet merged (open [PR #64080](https://github.com/vllm-project/vllm/pull/64080)).

### Performance Gaps

No direct head-to-head `riscv64` vs `arm64` vLLM benchmark was found in the sources searched (GitHub PRs, OpenSolvers, RISE blog, web search). Available `riscv64` measurements show:

- **RVV attention kernels:** On Sophgo SG2044 (VLEN=128, BF16, GQA 32Q/8KV, `head_size=128`), [PR #40119](https://github.com/vllm-project/vllm/pull/40119) achieved 2.27x decode (19.67 ms to 8.65 ms), 2.53x prefill (35.45 ms to 14.04 ms), and 3.70x mixed (843.70 ms to 228.33 ms) over the generic VEC path. On SpacemiT X100 (VLEN=256), [PR #42943](https://github.com/vllm-project/vllm/pull/42943) achieved 1.15x decode (23.58 ms to 20.54 ms), 3.01x prefill (231.41 ms to 76.89 ms), and 3.58x mixed (1498.77 ms to 418.41 ms).
- **W4A8 INT4 GEMM:** [PR #45269](https://github.com/vllm-project/vllm/pull/45269) achieved 4.91x-5.52x speedup (5.13x average) over scalar across AWQ shapes on 4 threads.
- **End-to-end throughput:** On Banana Pi BPI-SM10 (SpacemiT K3), stock X100 BF16 (7 worker cores, VLEN=256) reached 0.67 tok/s prompt and 0.43 tok/s decode on Qwen2.5 0.5B, and 0.09 tok/s prompt and 0.06 tok/s decode on Qwen2.5 3B. Using an out-of-tree SpacemiT A100 IME2 INT4 kernel (`opensolvers/vllm`, open upstream [PR #67027](https://github.com/vllm-project/vllm/pull/67027)) raised Qwen2.5 0.5B to 48.88 / 9.57 tok/s and Qwen2.5 3B to 14.47 / 3.86 tok/s ([OpenSolvers](https://www.opensolvers.com/apps/vllm.html)) [NEEDS VERIFICATION].
- **Pending RVV optimizations:** Open [PR #58257](https://github.com/vllm-project/vllm/pull/58257) (16-column RVV tile for narrow-M attention GEMMs: 1.134x-1.563x) and [PR #51132](https://github.com/vllm-project/vllm/pull/51132) (RVV FMA in transcendentals and INT4 GEMM: 1.11x-1.27x).

### Floating-Point and NaN Semantics Issues

Four open draft bugfix PRs document active floating-point correctness bugs in the RVV/RISC-V CPU backend:

- **Masked `exp()` leakage ([PR #53069](https://github.com/vllm-project/vllm/pull/53069)):** `FP32Vec8/16::exp()` returns `FLT_MIN` instead of `+0.0f` below the clamp bound, leaking `-inf` masked attention lanes into `cpu_attention_with_kv_cache`.
- **Undefined `erf()` lanes ([PR #64078](https://github.com/vllm-project/vllm/pull/64078)):** Masked `_m` negation leaves nonnegative lanes undefined under mask-agnostic fill-with-ones, producing NaNs in exact GELU (`test_cpu_gelu_and_mul` fails 2/4 on base).
- **Software BF16 rounding ([PR #64079](https://github.com/vllm-project/vllm/pull/64079)):** Software FP32-to-BF16 conversion truncates instead of round-to-nearest-even (RNE) and turns low-payload NaNs into infinities.
- **Dynamic `frm` in FP16 narrowing ([PR #52934](https://github.com/vllm-project/vllm/pull/52934)):** `FP16Vec8`/`FP16Vec16` use dynamic-rounding `vfncvt.f.f.w`, causing wrong outputs when caller `frm` is RTZ/RDN.

Security hardening gaps: Data not available (no RISC-V-specific security hardening audit or CFI/PAC comparison was found in `vllm-project/vllm` or research sources).

## 7. CI/CD Infrastructure

**Upstream vLLM has no `riscv64` CI.** A complete audit of all 23 workflow files in [.github/workflows](https://github.com/vllm-project/vllm/tree/70d00f8b312e253093c9dfde9c6d8d389e97b462/.github/workflows) and GitHub code searches across `.github/` and `.buildkite/` returned zero references to `riscv`, `riscv64`, `linux/riscv64`, or `RISCV`. `.gitlab-ci.yml`, `Jenkinsfile`, and `.cirrus.yml` do not exist.

| CI Dimension | amd64 (x86_64) | arm64 (aarch64) | riscv64 |
| --- | --- | --- | --- |
| GitHub Actions | Yes (`ubuntu-latest`, `vllm-runners`) | Yes (`macos-15`/`macos-26` smoke test) | No |
| Buildkite CI | Yes (CUDA, CPU, ROCm, XPU) | Yes (CUDA, CPU) | No |
| RISE RISC-V Runners | N/A | N/A | Downstream only (`riseproject-dev/python-wheels`) |
| Release-blocking tests | Yes | Yes | No |

Downstream, RISE builds and smoke-tests `vllm` natively on RISE RISC-V GitHub Runners (`ubuntu-24.04-riscv`, `quay.io/pypa/manylinux_2_39_riscv64`, `VLLM_TARGET_DEVICE=cpu`, `CMAKE_ARGS=-DVLLM_RVV_VLEN=0`) via `.github/workflows/build-vllm.yml` in [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels). Upstream `vllm-project/vllm` does not use RISE runners; all upstream RISC-V PRs are merged based on manual author testing on private hardware (Sophgo SG2044, SpacemiT X100/K1, Scaleway EM-RV1, or QEMU).

## 8. Distribution and Release Status

- **PyPI ([vllm](https://pypi.org/pypi/vllm/json)):** Latest release `v0.35.0` (2026-12-08) publishes only `manylinux_2_28_x86_64`, `manylinux_2_28_aarch64`, and source `.tar.gz`. Zero `riscv64` wheels exist across all published versions.
- **GitHub Releases ([v0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0)):** Publishes `x86_64`, `aarch64`, and `macosx_11_0_arm64` wheels (`+cpu`, `+xpu`, default) plus source tarballs. Zero `riscv64` assets across the latest 5 releases (`v0.31.0` through `v0.35.0`).
- **Linux distributions:** Not packaged in Ubuntu 26.04 (`resolute`) (confirmed via project graph and [Ubuntu Packages](https://packages.ubuntu.com/search?keywords=vLLM&suite=resolute&searchon=names&section=all)), Debian, or Arch Linux.
- **OCI / Docker:** No `Dockerfile.riscv64` exists in `docker/`.
- **RISE Python Wheels ([pypi.riseproject.dev](https://pypi.riseproject.dev/packages/)):** Provides patched native `cp312-abi3-manylinux_2_39_riscv64` wheels for `vllm` (`0.29.0+cpu`, `0.30.0`, with `0.31.0`-`0.33.0` tracked in [PR #3746](https://github.com/riseproject-dev/python-wheels/pull/3746) and [PR #4692](https://github.com/riseproject-dev/python-wheels/pull/4692)) and `vllm-router` (`0.1.15`). Note: the legacy GitLab `wheel_builder` index does not host `vllm` and proxies to PyPI.

**How to obtain a working binary on `riscv64`:** Users can install RISE's patched scalar wheel via `pip install vllm --extra-index-url https://pypi.riseproject.dev/simple --prefer-binary` (built with `VLLM_RVV_VLEN=0` against RISE's `torch` wheel), or build from source on `riscv64` with `VLLM_TARGET_DEVICE=cpu` and `-DVLLM_RVV_VLEN=128|256` to enable RVV kernels.

## 9. Dependencies

| Dependency | Role | riscv64 Build | riscv64 Test | riscv64 Release | Community / Blocking Notes |
| --- | --- | --- | --- | --- | --- |
| PyTorch | Runtime (critical) | Builds from source; Ubuntu `resolute` (`python3-torch`) | Partial; lacks full upstream CI ([pytorch#141550](https://github.com/pytorch/pytorch/issues/141550)) | Ubuntu `resolute`; RISE wheel (`2.13.0+cpu`, `2.14.0`); no upstream PyPI wheel | P0 gap for upstream `pip`; [pytorch#203797](https://github.com/pytorch/pytorch/issues/203797) (`matrix_exp` NaN hang) |
| NumPy | Runtime (critical) | Builds; Ubuntu `resolute` (`python3-numpy`) | Mostly passing; [numpy#32461](https://github.com/numpy/numpy/issues/32461) | Ubuntu `resolute`; RISE wheel (`2.5.1`); no upstream PyPI wheel ([numpy#30216](https://github.com/numpy/numpy/issues/30216)) | RVV 1.0 tracked in [numpy#26200](https://github.com/numpy/numpy/issues/26200) |
| oneDNN | Runtime (critical) | Builds; fetched by vLLM (`v3.13`); Ubuntu `resolute` (`libdnnl-dev`) | Emulated CI; real HW CI proposed ([oneDNN#5170](https://github.com/uxlfoundation/oneDNN/issues/5170)) | Upstream source and Ubuntu `resolute` | RV64 promoted to supported ([oneDNN#6201](https://github.com/uxlfoundation/oneDNN/issues/6201)) |
| tokenizers | Runtime (critical) | Builds from source ([tokenizers#1816](https://github.com/huggingface/tokenizers/issues/1816)) | Upstream wheel CI | PyPI `linux_riscv64` wheel ([tokenizers#1961](https://github.com/huggingface/tokenizers/issues/1961)) | No blocking issues |
| safetensors | Runtime (critical) | Builds; Ubuntu `resolute` (`python3-safetensors`) | Supported | PyPI `linux_riscv64` wheel and Ubuntu `resolute` | No blocking issues |
| HuggingFace Transformers | Runtime (critical) | Pure Python | Pure Python | PyPI (arch-independent) | No blocking issues |
| sentencepiece | Runtime (critical) | Builds; Ubuntu `resolute` (`python3-sentencepiece`) | Supported in Ubuntu `resolute` | Ubuntu `resolute`; no upstream PyPI wheel ([sentencepiece#1250](https://github.com/google/sentencepiece/issues/1250)) | Upstream wheel reverted in [#1226](https://github.com/google/sentencepiece/pull/1226) |
| tiktoken | Runtime (critical) | Builds from source | No upstream riscv64 CI | No upstream PyPI wheel; RISE wheel index | Upstream CI [PR #506](https://github.com/openai/tiktoken/pull/506) stalled |
| Python | Runtime (critical) | Supported (3.11-3.14 required by vLLM) | Upstream supported | Official CPython and distro packages | CPython officially supports RISC-V |
| OpenMP | Runtime (critical) | System `libgomp` used on riscv64 | Supported | Distro `libgomp1` | Preload missing in vLLM (open [PR #64080](https://github.com/vllm-project/vllm/pull/64080)) |
| CMake | Build (critical) | Supported (`>= 3.26.1`) | Supported | Distro packages | No blocking issues |
| GCC | Build (critical) | Supported (`>= 11.3` enforced; `>= 14` for BF16) | Supported | Distro packages | C++20 required by PyTorch headers |
| LLVM | Build (optional) | Supported | Supported | Distro packages | Needed if building with Clang (`>= 17` for BF16) |
| msgspec | Runtime (optional) | Builds from source | No upstream riscv64 CI | No upstream PyPI wheel | Upstream CI [PR #987](https://github.com/jcrist/msgspec/pull/987) stalled |
| BLAKE3 | Runtime (optional) | Builds; Ubuntu `resolute` (`python3-blake3`) | Supported | PyPI `linux_riscv64` wheel and Ubuntu `resolute` | Portable C/Rust fallback on riscv64 |
| outlines-core | Runtime (optional) | Builds | Supported | PyPI `linux_riscv64` wheel | Gated in open [PR #36981](https://github.com/vllm-project/vllm/pull/36981) |
| numba | Runtime (optional) | Ubuntu `resolute` (`python3-numba`); upstream open ([numba#6559](https://github.com/numba/numba/issues/6559)) | No upstream riscv64 CI | Ubuntu `resolute`; no upstream PyPI wheel | `llvmlite` lacks riscv64 support; JIT aborts on `R_RISCV_SET8` |
| torchaudio | Runtime (optional) | Excluded on `riscv64` in `requirements/cpu.txt` | Not tested | No riscv64 wheel | Disables audio multimodal models |
| torchvision | Runtime (optional) | Excluded on `riscv64` in `requirements/cpu.txt` | Not tested | No riscv64 wheel | Disables vision multimodal models |
| Protocol Buffers | Runtime (optional) | Builds; Ubuntu `resolute` (`python3-protobuf`) | Supported | Ubuntu `resolute`; no upstream prebuilt `protoc` ([protobuf#23206](https://github.com/protocolbuffers/protobuf/issues/23206)) | Python fallback or distro package used |
| OpenCV | Runtime (optional) | Builds; Ubuntu `resolute` (`python3-opencv`) | Supported | Ubuntu `resolute`; RISE wheel index | Gated in open [PR #36981](https://github.com/vllm-project/vllm/pull/36981) |
| Ray | Runtime (optional) | Tracked in RISE `wheel_builder` Milestone #2 | Data not available | Data not available for upstream PyPI riscv64 | Needed only for distributed multi-node serving |
| xgrammar | Runtime (optional) | Excluded on `riscv64` in `requirements/common.txt` | Not tested | No riscv64 wheel or Ubuntu package | Blocks `vllm` CLI startup without workaround |
| OpenBLAS (indirect) | Runtime (via PyTorch/NumPy) | Builds (`RISCV64_ZVL128B`/`ZVL256B`); Ubuntu `resolute` | Tested ([OpenBLAS#5811](https://github.com/OpenMathLib/OpenBLAS/issues/5811) fixed) | Ubuntu `resolute` and upstream source | RVV 1.0 tracked in [OpenBLAS#4050](https://github.com/OpenMathLib/OpenBLAS/issues/4050); RISE PyTorch OpenBLAS lacks `sbgemm_` |
| Triton (indirect) | Runtime (optional, x86_64 only) | Not supported on `riscv64` | Not tested | Not released for `riscv64` | vLLM CPU backend runs without Triton on `riscv64` |
| llguidance (indirect) | Runtime (optional) | Excluded on `riscv64` in `requirements/common.txt` | Not tested | No riscv64 wheel or Ubuntu package | Structured output engine |

Additional indirect dependencies confirmed present in Ubuntu 26.04 (`resolute`) `riscv64`: `orjson`, `Pillow`, `PyZMQ`, `mimalloc`, `gperftools` (`tcmalloc`), `OpenSSL`, `PCRE2`, `zstd`, `lz4`, and `brotli`. `pybase64` builds from source with a scalar C fallback; the Rust `parquet` crate builds natively via Cargo.

### Deep-Dive on Critical Numerics, SIMD, and JIT Dependencies

- **PyTorch -> OpenBLAS / oneDNN:** PyTorch is the primary bottleneck for upstream `pip` distribution. While RISE publishes native `torch 2.13.0+cpu` and `2.14.0` wheels (212,038 native test cases), RISE's bundled OpenBLAS exports `sgemm_` but not `sbgemm_`, causing `_C.abi3.so` import failures unless patched (addressed in RISE's `patches/vllm/` via `0002-cpu-probe-the-torch-openblas-for-sbgemm.patch`). oneDNN (`v3.13`, fetched by vLLM) provides RV64 support for W8A8 INT8, though real-hardware CI remains open ([oneDNN#5170](https://github.com/uxlfoundation/oneDNN/issues/5170)).
- **Numba -> llvmlite -> LLVM:** N-gram speculative decoding depends on Numba, which depends on `llvmlite` ([llvmlite#923](https://github.com/numba/llvmlite/issues/923)). Runtime JIT execution aborts on `R_RISCV_SET8`, leaving speculative decoding unusable on `riscv64`.

## 10. Ecosystem Status

- **RISE Project involvement:** RISE's Language Runtimes Working Group tracked vLLM's binary dependency chain in [language-runtimes-wg#38](https://github.com/riseproject-dev/language-runtimes-wg/issues/38) (migrated from `LR_01_029` / GitLab `wheel_builder` Milestone #2). In September 2026, [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels) added native `riscv64` builds for `vllm` (`0.29.0+cpu`, `0.30.0`) and `vllm-router` (`0.1.15`), published to [pypi.riseproject.dev](https://pypi.riseproject.dev/packages/) as part of a 1,506-package `riscv64` Python wheel index ([RISE blog, Nov 23, 2026](https://riseproject.dev/2026/11/23/python-on-risc-v-1500-packages-and-counting/)). No dedicated standalone RISE RFP for vLLM was found.
- **Related RISC-V vLLM ecosystem projects:**
  - `vllm-router` / vLLM Semantic Router: Packaged by RISE (`0.1.15`); the Go router achieved ~270-280 req/s on SpacemiT X60 under openKylin 2.0 SP1 ([OSPP2026 blog](https://vllm-sr.ai/blog/ospp-riscv64-semantic-router/)) [NEEDS VERIFICATION].
  - [sophgo/vllm-tpu](https://github.com/sophgo/vllm-tpu/blob/master/Dockerfile.sophtpu_riscv): Provides `Dockerfile.sophtpu_riscv` for vLLM v0.11.0 on Sophon TPU with RISC-V hosts.
  - [qiujiandong/riscv-vllm](https://github.com/qiujiandong/riscv-vllm): Port of vLLM v0.11.0 for openEuler 24.03 LTS SP2 on `riscv64`.
- **Contributing organizations and tested hardware:** Upstream RISC-V work is driven by **ISCAS** (`@lyd1992`, `@I3eg1nner`, RISE general member), **ZTE** (`@langc23`, RISE general member), and **Nankai University** (`@velonica0`), reviewed primarily by **Intel** (`@bigPYJ1151`). Hardware validated includes Sophgo SG2044 (64-core, RVV 1.0 VLEN=128), SpacemiT X100 / K3 (RVV 1.0 VLEN=256 + A100 IME2), SpacemiT K1 / BananaPi F3 (VLEN=256), Scaleway EM-RV1, and `qemu-riscv64`.


## 11. Known Bugs and Active Issues

GitHub issue search on `vllm-project/vllm` returns no open RISC-V-specific issues; active RISC-V correctness and runtime defects are tracked as open pull requests.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [PR #53069](https://github.com/vllm-project/vllm/pull/53069) | Return zero below exp clamp bound | Open (draft) | High (correctness) | `FP32Vec8/16::exp()` returns `FLT_MIN` instead of `+0.0f` for `-inf` attention masks on SpacemiT X60 (VLEN=256), leaking masked lanes into `cpu_attention_with_kv_cache` |
| [PR #64078](https://github.com/vllm-project/vllm/pull/64078) | Define all erf lanes with sign injection | Open (draft) | High (correctness) | Masked `_m` negation in RVV `erf()` leaves nonnegative lanes undefined under mask-agnostic fill-with-ones, producing NaNs in exact GELU and fused MoE GELU (`test_cpu_gelu_and_mul` fails 2/4 on base, 4/4 pass with fix) |
| [PR #64079](https://github.com/vllm-project/vllm/pull/64079) | Round software BF16 conversions to nearest even | Open (draft) | High (correctness) | Software FP32-to-BF16 truncates instead of RNE and corrupts low-payload NaNs into infinities; 667,067/1,458,753 mismatches on Scaleway EM-RV1 scalar test and 128/128 in SiLU rounding regression |
| [PR #52934](https://github.com/vllm-project/vllm/pull/52934) | Use explicit RNE for FP16 narrowing | Open (draft) | Medium (correctness) | `FP16Vec8`/`FP16Vec16` use dynamic-rounding `vfncvt.f.f.w`; under RTZ/RDN, 52/192 lanes differ from RNE and `rotary_embedding` FP16 outputs `0x3e01` instead of `0x3e02` |
| [Issue #70950](https://github.com/vllm-project/vllm/issues/70950) | `[CPU] CVT_FP8_TO_BF16_EXT` decodes FP8 E4M3 +/-0 as +/-2^-7 x scale | Open | Medium (correctness) | Generic CPU backend FP8 bug; FP8 KV cache is not enabled on RVV |
| [PR #36981](https://github.com/vllm-project/vllm/pull/36981) | Platform-gate dependencies without riscv64 wheels | Open | High (packaging) | Missing riscv64 wheels for `numba`, `outlines_core`, `opencv-python-headless`, `mistral_common[image]`, and `xgrammar`; missing `xgrammar` blocks the `vllm` CLI (`from vllm import LLM` works) |
| [PR #64080](https://github.com/vllm-project/vllm/pull/64080) | Include bundled OpenMP runtime preload | Open | Medium (runtime) | Bundled OpenMP runtime preload is missing for RISC-V CPU builds |
| [OpenSolvers K3 notes](https://www.opensolvers.com/apps/vllm.html) | Unresolved `sbgemm_` symbol in `_C.abi3.so` | Downstream patched | High (runtime) | RISE PyTorch OpenBLAS exports `sgemm_` but not `sbgemm_`, failing `_C` import when `VLLM_HAS_OPENBLAS` is defined; also reported in [#53069](https://github.com/vllm-project/vllm/pull/53069), [#52934](https://github.com/vllm-project/vllm/pull/52934), [#64078](https://github.com/vllm-project/vllm/pull/64078); patched in [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels) (`0002-cpu-probe-the-torch-openblas-for-sbgemm.patch`) |
| [OpenSolvers K3 notes](https://www.opensolvers.com/apps/vllm.html) | Numba JIT `R_RISCV_SET8` relocation abort | Open (upstream Numba) | Medium (feature) | Numba JIT aborts on unimplemented RISC-V relocation `R_RISCV_SET8`, breaking N-gram speculative decoding [NEEDS VERIFICATION] |

**Correctness bugs summary:** Four open RISC-V-specific numeric correctness defects remain unmerged on `main`: `exp()` underflow clamping ([#53069](https://github.com/vllm-project/vllm/pull/53069)), RVV `erf()` undefined lanes ([#64078](https://github.com/vllm-project/vllm/pull/64078)), software BF16 rounding and NaN handling ([#64079](https://github.com/vllm-project/vllm/pull/64079)), and FP16 narrowing rounding-mode dependence ([#52934](https://github.com/vllm-project/vllm/pull/52934)). Earlier critical correctness bugs - including `-inf * 0.0 = NaN` in `exp()` ([#40428](https://github.com/vllm-project/vllm/pull/40428)), hardcoded `zvl128b` segfaults ([#39478](https://github.com/vllm-project/vllm/pull/39478)), and SG2044 RVV detection fallback ([#43179](https://github.com/vllm-project/vllm/pull/43179)) - have been merged.

## 12. Objections and Upstream Blockers

**1. No upstream riscv64 CI.** Confirmed by inspecting all 23 workflows in [.github/workflows](https://github.com/vllm-project/vllm/tree/70d00f8b312e253093c9dfde9c6d8d389e97b462/.github/workflows) and `.buildkite/`. Every RISC-V PR is merged on author-provided manual test output, allowing silent regressions (such as `exp()`, `erf()`, and VLEN detection) to land on `main`.

**2. No upstream riscv64 wheels or Dockerfile.** Neither [PyPI](https://pypi.org/pypi/vllm/json) nor [GitHub Releases](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) publishes `riscv64` wheels, and no `docker/Dockerfile.riscv64` exists. Users must rely on RISE's downstream patched wheels at [pypi.riseproject.dev](https://pypi.riseproject.dev/packages/) or build from source.

**3. Single reviewer dependency.** All RISC-V CPU backend PRs are reviewed and merged by Intel CPU maintainer `@bigPYJ1151` (`jiang1.li@intel.com`), with no second designated RISC-V area owner.

**4. Upstream dependency wheel gaps.** Official PyPI `riscv64` wheels remain absent for PyTorch ([pytorch#141550](https://github.com/pytorch/pytorch/issues/141550)), NumPy ([numpy#30216](https://github.com/numpy/numpy/issues/30216)), `sentencepiece` ([sentencepiece#1250](https://github.com/google/sentencepiece/issues/1250)), `tiktoken` ([tiktoken#506](https://github.com/openai/tiktoken/pull/506)), `msgspec` ([msgspec#987](https://github.com/jcrist/msgspec/pull/987)), `xgrammar`, and `llguidance`. RISE's index bridges most of these, but standard `pip install vllm` against PyPI alone remains blocked.

**5. Feature parity gaps.** Chunked prefill and prefix caching are still pending in open PR [#62184](https://github.com/vllm-project/vllm/pull/62184). FP8 KV cache is unsupported on RVV. Multimodal models are disabled because `torchaudio`, `torchvision`, and `torchcodec` are excluded on `riscv64` in `requirements/cpu.txt`. `tcmalloc` bundling is not enabled for `riscv64` in `setup.py`.

**Acceptance probability:** High for well-tested in-tree CPU backend PRs (`#sig-cpu` has merged 19+ RISC-V commits covering RVV attention, WNA16, W4A8, and oneDNN INT8). Upstream CI adoption and official wheel publishing require dedicated runner integration and maintainer sponsorship.

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** RISE
- **Justification:** Upstream vLLM has no riscv64 CI across all 23 workflows in [.github/workflows](https://github.com/vllm-project/vllm/tree/70d00f8b312e253093c9dfde9c6d8d389e97b462/.github/workflows) or `.buildkite/`, and publishes no riscv64 wheels on [PyPI](https://pypi.org/pypi/vllm/json) or [GitHub Releases](https://github.com/vllm-project/vllm/releases/tag/v0.35.0). Release is provided by RISE, not upstream: [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels) builds and publishes patched `manylinux_2_39_riscv64` wheels to [pypi.riseproject.dev](https://pypi.riseproject.dev/packages/), placing vLLM at orange (`downstream-only`) under the patched distribution floor despite substantial merged upstream RVV CPU backend code.
- **Pending work that could change the grade:** Upstream has open RISC-V PRs for packaging ([#36981](https://github.com/vllm-project/vllm/pull/36981)), chunked prefill/prefix caching ([#62184](https://github.com/vllm-project/vllm/pull/62184)), OpenMP preload ([#64080](https://github.com/vllm-project/vllm/pull/64080)), RVV correctness fixes ([#52934](https://github.com/vllm-project/vllm/pull/52934), [#53069](https://github.com/vllm-project/vllm/pull/53069), [#64078](https://github.com/vllm-project/vllm/pull/64078), [#64079](https://github.com/vllm-project/vllm/pull/64079)), and RVV/IME2 performance ([#51132](https://github.com/vllm-project/vllm/pull/51132), [#58257](https://github.com/vllm-project/vllm/pull/58257), [#67027](https://github.com/vllm-project/vllm/pull/67027)). Downstream, RISE tracks vLLM wheel updates (0.31.0-0.33.0 in [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels) PRs #3746 and #4692); adopting RISE RISC-V Runners in upstream vLLM CI and publishing upstream riscv64 wheels would raise the grade to blue or green.

## 14. Investment Analysis

RISE has already funded and delivered downstream `manylinux_2_39_riscv64` wheel builds for `vllm`, `vllm-router`, PyTorch (2.13.0/2.14.0), and NumPy via [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels) on RISE RISC-V GitHub Runners ([pypi.riseproject.dev](https://pypi.riseproject.dev/packages/)). Upstream has also already merged W4A8 INT4 GEMM ([#45269](https://github.com/vllm-project/vllm/pull/45269)), WNA16 micro-GEMM ([#44324](https://github.com/vllm-project/vllm/pull/44324)), BF16 on VLEN=256 ([#45243](https://github.com/vllm-project/vllm/pull/45243)), and INT4 LUT LMUL reduction ([#47538](https://github.com/vllm-project/vllm/pull/47538)). The sizing below covers only remaining unmerged or unstarted work, in person-weeks (pw).

### 14.1 Functional Enablement

- **Land open correctness and runtime PRs (2-3 pw):** Finalize and merge [#53069](https://github.com/vllm-project/vllm/pull/53069), [#64078](https://github.com/vllm-project/vllm/pull/64078), [#64079](https://github.com/vllm-project/vllm/pull/64079), [#52934](https://github.com/vllm-project/vllm/pull/52934), [#64080](https://github.com/vllm-project/vllm/pull/64080), [#36981](https://github.com/vllm-project/vllm/pull/36981), and upstream RISE's `sbgemm_` OpenBLAS probe patch.
- **Chunked prefill and prefix caching (1-2 pw):** Complete review and hardware validation for open PR [#62184](https://github.com/vllm-project/vllm/pull/62184).
- **Upstream `docker/Dockerfile.riscv64` (2-3 pw):** Mirror `Dockerfile.cpu` build stages for `linux/riscv64`.
- **Upstream dependency PyPI wheels (6-10 pw):** Push upstream `riscv64` PyPI wheels for `sentencepiece` ([sentencepiece#1250](https://github.com/google/sentencepiece/issues/1250)), `tiktoken` ([tiktoken#506](https://github.com/openai/tiktoken/pull/506)), `msgspec` ([msgspec#987](https://github.com/jcrist/msgspec/pull/987)), and coordinate PyTorch upstream wheels ([pytorch#141550](https://github.com/pytorch/pytorch/issues/141550)).

### 14.2 Performance Optimization

- **Land open RVV/IME2 performance PRs (2-3 pw):** Review and merge [#58257](https://github.com/vllm-project/vllm/pull/58257) (16-column RVV tile, 1.13x-1.56x on narrow-M GEMMs), [#51132](https://github.com/vllm-project/vllm/pull/51132) (RVV FMA in transcendentals and INT4 GEMM, 1.11x-1.27x), and [#67027](https://github.com/vllm-project/vllm/pull/67027) (SpacemiT A100 `vmadot.hp` INT4 GEMM).
- **Decode kernel bandwidth optimization on VLEN=256 (4-6 pw):** Address the 1.15x decode speedup vs 3.01x prefill speedup observed on SpacemiT X100 ([#42943](https://github.com/vllm-project/vllm/pull/42943)).

### 14.3 CI/CD Infrastructure

- **Upstream RISE RISC-V Runners integration (2-4 pw):** Add a native `riscv64` build and smoke-test workflow to `.github/workflows/` using [ci.riseproject.dev](https://ci.riseproject.dev/).
- **Multi-VLEN hardware test matrix (3-5 pw):** Add VLEN=128 (SG2044) and VLEN=256 (SpacemiT X100) regression coverage to catch VLEN-specific failures.

### 14.4 Ecosystem Enablement

- **Upstream riscv64 wheel release pipeline (2-3 pw):** Publish `manylinux_2_39_riscv64` wheels directly from `vllm-project/vllm` to PyPI and GitHub Releases so RISE's downstream bridge can be retired.
- **Official riscv64 install documentation (1-2 pw):** Add a RISC-V tab to `docs/getting_started/installation/cpu.md`.
- **Second RISC-V area owner (1 pw):** Onboard a second committer for RISC-V CPU backend reviews to remove the single-reviewer bottleneck on `@bigPYJ1151`.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Land open correctness, packaging, and OpenMP/sbgemm PRs | 2-3 | Upstream / RISE | Critical |
| Functional | Chunked prefill and prefix caching (#62184) | 1-2 | Upstream | High |
| Functional | Upstream PyPI wheels (PyTorch, sentencepiece, tiktoken, msgspec) | 6-10 | Upstream / RISE | Critical |
| Functional | Upstream `docker/Dockerfile.riscv64` | 2-3 | Upstream | Medium |
| Performance | Land open RVV/IME2 PRs (#58257, #51132, #67027) | 2-3 | Upstream / Vendor | High |
| Performance | Decode kernel bandwidth optimization (VLEN=256) | 4-6 | Vendor / Upstream | Medium |
| CI/CD | Upstream RISE RISC-V Runners CI workflow | 2-4 | RISE / Upstream | Critical |
| CI/CD | Multi-VLEN hardware test matrix (VLEN=128, VLEN=256) | 3-5 | Vendor / RISE | High |
| Ecosystem | Upstream riscv64 wheel release pipeline (PyPI/GitHub) | 2-3 | Upstream / RISE | High |
| Ecosystem | Official riscv64 installation documentation | 1-2 | Upstream | Medium |
| Ecosystem | Second RISC-V area owner / reviewer | 1 | Upstream | High |
| **Total** | | **26-42** | | |

## 15. References

- [vLLM GitHub repository](https://github.com/vllm-project/vllm)
- [vLLM homepage](https://www.vllm.ai/)
- [vLLM PyPI package JSON](https://pypi.org/pypi/vllm/json)
- [vLLM v0.35.0 GitHub Release](https://github.com/vllm-project/vllm/releases/tag/v0.35.0)
- [vLLM GitHub Actions workflows](https://github.com/vllm-project/vllm/tree/70d00f8b312e253093c9dfde9c6d8d389e97b462/.github/workflows)
- [PyTorch Foundation welcomes vLLM](https://pytorch.org/blog/pytorch-foundation-welcomes-vllm/)
- [RISE Python Wheels repository](https://github.com/riseproject-dev/python-wheels)
- [RISE Python Package Index](https://pypi.riseproject.dev/packages/)
- [RISE blog: Python on RISC-V - 1500 Packages and Counting (2026-11-23)](https://riseproject.dev/2026/11/23/python-on-risc-v-1500-packages-and-counting/)
- [RISE Language Runtimes WG issue #38: Build vllm dependencies](https://github.com/riseproject-dev/language-runtimes-wg/issues/38)
- [RISE RISC-V Runners](https://ci.riseproject.dev/)
- [OpenSolvers: vLLM on the K3 - install and the A100 IME2 GEMM](https://www.opensolvers.com/apps/vllm.html)
- [Issue #8996: RISC-V support question](https://github.com/vllm-project/vllm/issues/8996)
- [Issue #19611: Add RISC-V support](https://github.com/vllm-project/vllm/issues/19611)
- [Issue #25737: Unconditional IPEX dependencies on RISC-V](https://github.com/vllm-project/vllm/issues/25737)
- [Issue #38974: Attribution/authorship for RISC-V CPU backend PR chain](https://github.com/vllm-project/vllm/issues/38974)
- [Issue #70950: CPU CVT_FP8_TO_BF16_EXT FP8 E4M3 zero decoding](https://github.com/vllm-project/vllm/issues/70950)
- [PR #22112: Add riscv64 support with scalar](https://github.com/vllm-project/vllm/pull/22112)
- [PR #25816: Improve CPU backend compatibility for RISC-V](https://github.com/vllm-project/vllm/pull/25816)
- [PR #36578: Add RISC-V support for CPU backend (v2)](https://github.com/vllm-project/vllm/pull/36578)
- [PR #36981: Platform-gate dependencies without riscv64 wheels](https://github.com/vllm-project/vllm/pull/36981)
- [PR #39478: Support multiple RVV VLEN targets via compile-time dispatch](https://github.com/vllm-project/vllm/pull/39478)
- [PR #40119: Add RVV-optimized attention kernels (VLEN=128)](https://github.com/vllm-project/vllm/pull/40119)
- [PR #40428: Clamp exp() input on RISC-V](https://github.com/vllm-project/vllm/pull/40428)
- [PR #40569: Auto-bind OMP threads on RISC-V](https://github.com/vllm-project/vllm/pull/40569)
- [PR #42730: Add missing RVV cpu_types helpers for WNA16](https://github.com/vllm-project/vllm/pull/42730)
- [PR #42943: Add VLEN=256 support to RVV attention kernels](https://github.com/vllm-project/vllm/pull/42943)
- [PR #43179: Fix _riscv_supports_rvv_vlen128() without zvl flags](https://github.com/vllm-project/vllm/pull/43179)
- [PR #44478: Enable oneDNN W8A8 INT8 on RISC-V](https://github.com/vllm-project/vllm/pull/44478)
- [PR #45269: Add RVV path for W4A8 INT4 GEMM](https://github.com/vllm-project/vllm/pull/45269)
- [PR #47532: Fix VLEN detection for RVV attention path](https://github.com/vllm-project/vllm/pull/47532)
- [PR #47538: Reduce LMUL pressure in INT4 LUT dequant](https://github.com/vllm-project/vllm/pull/47538)
- [PR #51132: Use RVV FMA in FP32Vec transcendentals and INT4 GEMM](https://github.com/vllm-project/vllm/pull/51132)
- [PR #52934: Use explicit RNE for FP16 narrowing](https://github.com/vllm-project/vllm/pull/52934)
- [PR #53069: Return zero below exp clamp bound](https://github.com/vllm-project/vllm/pull/53069)
- [PR #58257: Use 16-column RVV tile for narrow-M attention GEMMs](https://github.com/vllm-project/vllm/pull/58257)
- [PR #62184: Enable chunked prefill and prefix caching on RISC-V](https://github.com/vllm-project/vllm/pull/62184)
- [PR #64078: Define all erf lanes with sign injection](https://github.com/vllm-project/vllm/pull/64078)
- [PR #64079: Round software BF16 conversions to nearest even](https://github.com/vllm-project/vllm/pull/64079)
- [PR #64080: Include bundled OpenMP runtime preload](https://github.com/vllm-project/vllm/pull/64080)
- [PR #67027: Add SpacemiT A100 vmadot.hp int4 GEMM](https://github.com/vllm-project/vllm/pull/67027)
- [PyTorch RISC-V CI issue #141550](https://github.com/pytorch/pytorch/issues/141550)
- [NumPy manylinux riscv64 wheels issue #30216](https://github.com/numpy/numpy/issues/30216)
- [sentencepiece riscv64 wheel issue #1250](https://github.com/google/sentencepiece/issues/1250)
- [tiktoken riscv64 CI PR #506](https://github.com/openai/tiktoken/pull/506)
- [msgspec riscv64 CI PR #987](https://github.com/jcrist/msgspec/pull/987)
