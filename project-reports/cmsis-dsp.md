---
title: CMSIS-DSP
parent: Project Reports
color: orange
dependencies:
  - name: NumPy
    relation: runtime-dependency
    criticality: optional
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: LLVM
    relation: build-dependency
    criticality: optional
  - name: setuptools
    relation: build-dependency
    criticality: optional
  - name: Python
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="cmsis-dsp" %}

# CMSIS-DSP

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange<br/>
**Scope:** RISC-V (riscv64/linux) support status for CMSIS-DSP<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

CMSIS-DSP is Arm's digital signal processing function library, part of the CMSIS family. The repository is [ARM-software/CMSIS-DSP](https://github.com/ARM-software/CMSIS-DSP) and the documentation is at [arm-software.github.io/CMSIS-DSP](https://arm-software.github.io/CMSIS-DSP/). The core is a self-contained C library: Source/CMakeLists.txt has no find_package, FetchContent or find_library calls, and the root CMakeLists.txt only does add_subdirectory(Source). The repository also holds a Python wrapper (PyPI project `cmsisdsp`), a C++ template library (dsppp/), and vendored Ne10/ and ComputeLibrary/ helpers for NEON. License is Apache 2.0.

Vector acceleration targets Arm only: Helium/MVE on Cortex-M, NEON on Cortex-A, and the Arm DSP extension (`ARM_MATH_DSP`). Documentation lists only Cortex-M and Cortex-A targets, with tests on Cortex-M0, M4, M7, M33 and M55 (Arm Fast Models, CMake). RISC-V is not mentioned.

Governance: Arm is the vendor and owner (GitHub org ARM-software). No foundation, MAINTAINERS, OWNERS, CODEOWNERS, PLATFORMS.md or SUPPORT.md file exists in the clone at commit 9f64ba31 (2026-11-19). Commit authorship is dominated by Arm staff: Christophe Favergeon has 688 commits plus about 34 under alternate identities, and 202 commits since 2024-01-01. Other Arm staff: Jonatan Antoni (23), Martin Guenther (22+11), Claudio Martino (17), Vladimir Marchenko (7). Non-Arm contributors include Thomas Tornblom of IAR (11 commits). The project is active: the latest commits (2026-11-17 to 2026-11-19) are Arm-authored fixes for clang and M0 test issues.

Community stance on new ports: not documented. No platform or tier document exists, and Data not available: full issue/PR thread contents (see Section 11). Arm is not a RISE member ([RISE members](https://riseproject.dev/members/)), so CMSIS-DSP is not a RISE-backed project.

## 2. Port History and Upstreaming Timeline

No upstream RISC-V port history exists.

| Date | Event | Source |
|---|---|---|
| 2016-03-11 | First commit in the cloned history (988 commits) | Local clone of [CMSIS-DSP](https://github.com/ARM-software/CMSIS-DSP) |
| 2024-07-04 | Issue #193 opened (Arm DSP macro guards on float filter functions; not a RISC-V port) | [Issue #193](https://github.com/ARM-software/CMSIS-DSP/issues/193) |
| 2026-08-22 | PR #332 opened, linked to #193, open, no maintainer review | [PR #332](https://github.com/ARM-software/CMSIS-DSP/pull/332) |
| 2026-11-19 | HEAD of main (9f64ba31), no RISC-V code | Local clone |

- `git log -i --grep=risc` returned 0 commits; `git log -S riscv` returned 0 commits; commit searches for riscv, riscv64, RISC-V, rvv and risc found 0 results each.
- Key RISC-V contributors: none upstream.
- Fully upstream: not applicable. The only RISC-V-capable derivative found is Nuclei NMSIS-DSP, a downstream port that its [changelog](https://nuclei-software.github.io/NMSIS/dsp/changelog.html) says syncs with CMSIS-DSP v1.15.0 and has experimental RV32 Vector support [NEEDS VERIFICATION: not verified in depth]. pulp-dsp ([repo](https://github.com/mandulaj/pulp-dsp)) is a separate RISC-V DSP library, not a CMSIS-DSP port.

## 3. Upstream Support Tier

Formal tier policy: none. There is no platform or tier document; the supported-architecture list on the docs site is the de facto policy and it is Arm-only.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Upstream CI | Yes (ubuntu-24.04: runtest, runcpptest, pack) | Yes (runneontest on ubuntu-24.04-arm, NEON) | None |
| Release-blocking | Data not available: release gating not verified | Data not available | No |
| Official binaries | PyPI manylinux x86_64 wheels (1.9.2 to 1.10.1) | PyPI manylinux aarch64 wheels (1.10.0 to 1.10.2) | None |
| Documented support | Host build (HOST=ON) | Documented (NEON, Helium) | Not mentioned |

## 4. Technical Architecture and RISC-V-Specific Subsystems

SIMD dispatch in Include/arm_math_types.h is Arm-specific: `__ARM_FEATURE_MVE`, `ARM_MATH_NEON`, `ARM_MATH_NEON_FLOAT16`, plus the DSP extension. dsppp/Include/dsppp/arch.hpp selects among MVE, DSP and NEON only. No JIT, crypto or assembly backends exist; the only .S files are Arm Cortex-M startup files under Testing/cmsis_build/RTE/Device. All vector paths are C intrinsics, not hand-tuned assembly.

Files under Source/ and Include/ referencing each macro:

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Vector (Helium/MVE, ARM_MATH_MVEF 178 files, MVEI 164) | n/a | n/a (Arm Cortex-M) | n/a |
| NEON (ARM_MATH_NEON 182 files, `__aarch64__` 26) | missing (scalar fallback) | partial (intrinsics) | missing |
| Arm DSP extension (ARM_MATH_DSP 83 files) | n/a | n/a | n/a |
| SSE/AVX (`__SSE*`, `__AVX*`, `__x86_64__`) | 0 files, missing | n/a | n/a |
| RVV | n/a | n/a | missing (no stub) |
| RISC-V P extension (packed SIMD) | n/a | n/a | missing |
| Scalar C fallback | works (CI-tested) | works (CI-tested) | portable C only, untested upstream |

Grep for `__riscv`, `riscv`, `risc-v`, rvv, vsetvl, riscv_vector, vle32, zve32, xtheadvector, rv32 and rv64gc found no code. The only "rvv" and "rv64" matches are base64 image data inside three Jupyter notebooks under PythonWrapper/examples (false positives). There is no arch/riscv directory. The library has only portable scalar C, which should compile on riscv64 through the generic paths, but this has not been verified [NEEDS VERIFICATION].

## 5. Build System, Cross-Compilation, and Toolchain

No riscv64 build documentation, toolchain file, Dockerfile or CI job exists. BUILDING.md, INSTALL, docs/building.md, docs/cross-compilation.md, cmake/riscv64.cmake and Dockerfile.riscv64 are absent. The only usable recipe is the generic host build in the [README](https://github.com/ARM-software/CMSIS-DSP).

Build options (Source/CMakeLists.txt): NEON, NEONEXPERIMENTAL, HELIUM, MVEF, MVEI, MVEFLOAT16, HELIUMEXPERIMENTAL all OFF; LOOPUNROLL ON; ROUNDING OFF; MATRIXCHECK OFF; DISABLEFLOAT16 OFF; HOST OFF; AUTOVECTORIZE OFF; LAXVECTORCONVERSIONS ON; FASTBUILD OFF. HOST=ON adds the define `__GNUC_PYTHON__` (Source/configDsp.cmake), which makes Include/arm_math_types.h skip CMSIS-Core. Without HOST, `-DCMSISCORE=<path to CMSIS_6/CMSIS/Core>` is required. The README says NEON must not be enabled on x86 hosts and that `-DDISABLEFLOAT16=ON` avoids float16 compiler problems.

Best-effort native riscv64 command, derived from the README host recipe and not tested or documented upstream:

    cmake -S . -B build -DCMAKE_BUILD_TYPE=Release -DHOST=ON -DDISABLEFLOAT16=ON -DCMSISDSP_INSTALL=OFF -DCMAKE_C_FLAGS_RELEASE="-O3 -ffast-math"
    cmake --build build

Cross compilation needs a user-supplied toolchain file (for example CMAKE_SYSTEM_PROCESSOR=riscv64, CMAKE_C_COMPILER=riscv64-linux-gnu-gcc). Toolchain minimum versions: Data not available (not stated in the repository). QEMU: no usage documented; the Testing/ framework targets Arm FVP. Known build failures on riscv64: Data not available (no build was run).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Scalar C functions | Yes | Yes | Plausible (HOST=ON), unverified |
| Vector acceleration | None (scalar) | NEON (partial) | None |
| Python wrapper wheels | Yes (to 1.10.1) | Yes (to 1.10.2) | None; sdist only |
| Float16 | Compiler dependent | Yes | Data not available |

- Functional gaps: no known functional gap other than the absence of any verified riscv64 build or test.
- Performance gaps: no riscv64 benchmark data found. Not verified: benchmark results. Delta from missing RVV: Data not available.
- Security hardening gaps: Data not available (not verified).
- NaN and floating-point semantics: no matching issues were found for "riscv nan floating". No documented issue.

## 7. CI/CD Infrastructure

No riscv64 CI exists. All 7 files in [.github/workflows](https://github.com/ARM-software/CMSIS-DSP/tree/main/.github/workflows) were read at commit 9f64ba31. A case-insensitive search for riscv, risc-v, rv64, rvv, qemu, binfmt and platform under .github/ found no matches. No .gitlab-ci.yml, Jenkinsfile or .cirrus.yml exists. The gh-pages and bigfft branches were not inspected.

| File | Triggers | Runner |
|---|---|---|
| gh-pages.yml | push to gh-pages, workflow_dispatch | ubuntu-latest |
| pack.yml | workflow_dispatch, pull_request, push to main, release | ubuntu-24.04 |
| python-wrapper-windows.yml | pull_request (head ref starting "windows") | windows-latest |
| runcpptest.yaml | workflow_dispatch, pull_request, push | ubuntu-24.04 |
| runneontest.yaml | workflow_dispatch, pull_request, push | ubuntu-24.04-arm |
| runtest.yaml | workflow_dispatch, pull_request, push | ubuntu-24.04 |
| runwinarm.yml | workflow_dispatch, push to winarm | windows-11-arm |

runtest.yaml uses an AC6/CLANG/GCC matrix through CMSIS-Toolbox and Arm virtual hardware (FVP).

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI job | Yes | Yes (native, NEON) | None |
| Emulation | n/a | n/a | None (no QEMU) |
| RISE runners | n/a | n/a | None found |
| Hardware | GitHub-hosted | GitHub-hosted arm | None |

## 8. Distribution and Release Status

- PyPI: the project is named `cmsisdsp` ([PyPI JSON](https://pypi.org/pypi/cmsisdsp/json)); `cmsis-dsp` returns 404. Latest is 1.10.3 (2026-06-09), sdist only. Wheels: 1.10.2 manylinux aarch64 and macOS arm64 (cp39 to cp313); 1.10.1 also manylinux x86_64 and win_amd64; 1.10.0 manylinux aarch64; 1.2.1 to 1.9.1 sdist only. No filename contains riscv.
- RISE wheel index: the [RISE simple index](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/cmsisdsp/) lists the same files as PyPI; no riscv64. The [wheel builder package list](https://riseproject.gitlab.io/python/wheel_builder/) does not include CMSIS-DSP.
- Ubuntu 26.04 (resolute): no package matches [CMSIS-DSP by name](https://packages.ubuntu.com/search?keywords=CMSIS-DSP&suite=resolute&searchon=names&section=all), and none matches "cmsis". Other names (python3-cmsis-dsp, libcmsis-dsp) do not exist.
- Arch Linux RISC-V: Not verified: the [index](https://archriscv.felixc.at/) was not checked, so the result is inconclusive.
- GitHub releases (v1.18.0, v1.17.1, v1.17.0, v1.16.2, v1.15.0): each shows "Assets 3" but filenames are Data not available. Release notes do not mention RISC-V. Asset contents are unverified.

To get a working binary on riscv64 today, a user must build from source (sdist on PyPI or the C library via the HOST=ON recipe in Section 5). Neither path is verified.

## 9. Dependencies

| Name | Role | riscv64 build | riscv64 test | riscv64 release | community |
|---|---|---|---|---|---|
| NumPy | runtime-dependency, optional (Python wrapper) | Builds in Ubuntu riscv64 | Not verified | Ubuntu package present; upstream has no manylinux riscv64 wheels | [numpy/numpy#30216](https://github.com/numpy/numpy/issues/30216) open |
| CMake | build-dependency, critical | Data not available: not verified | Data not available | Data not available | Data not available |
| GCC | build-dependency, critical | Data not available: not verified | Data not available | Data not available | Data not available |
| LLVM | build-dependency, optional | Data not available: not verified | Data not available | Data not available | Data not available |
| setuptools | build-dependency, optional | Data not available: not verified | Data not available | Data not available | Data not available |
| Python | runtime-dependency, optional | Data not available: not verified | Data not available | Data not available | Data not available |

NumPy: python3-numpy 1:2.3.5+ds-3ubuntu1 and python3-numpy-dev are published for riscv64 in resolute (packages.ubuntu.com and Launchpad getPublishedBinaries). The Python wrapper requires numpy>=1.23.5 at runtime and numpy>=2.0.0, cmake, setuptools and wheel at build time (setup.py, pyproject.toml). Six numpy issues match "riscv64". See the NumPy report at project-reports/numpy.md.

The core C library has no external dependencies. The vendored Ne10/, ComputeLibrary/ and dsppp/ directories are in-tree, not external. Only cmake/CMSISDSPVersion.cmake uses find_package(Git QUIET). Because the C library has no JIT, crypto or allocator dependencies, no deeper recursion applies.

## 11. Known Bugs and Active Issues

No riscv64-specific bug is known. No ARM-software/CMSIS-DSP issues match "riscv64 performance", "riscv64 bug" or "riscv nan floating". Not verified: issue and PR contents beyond these matches, so absence is not fully confirmed.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#193](https://github.com/ARM-software/CMSIS-DSP/issues/193) | Several functions in FilteringFunctions should not have DSP extended macros | Open, enhancement (2024-07-04) | Low | Only hit for "riscv"; the match likely comes from "P extension" wording (inference). Concerns arm_conv_f32, arm_conv_partial_f32, arm_correlate_f32, arm_correlate_f16 guarded by ARM_MATH_DSP. Maintainer christophe0606 agreed on 2024-07-05 that the guard will be removed. |
| [PR #332](https://github.com/ARM-software/CMSIS-DSP/pull/332) | Decouple floating-point loop unrolling from DSP extensions | Open (2026-08-22), no maintainer review | Low | Fixes #193. Author sylvesterkaczmarek. Not RISC-V related. Not verified: full merge status [NEEDS VERIFICATION]. |

Correctness bugs on riscv64: none confirmed.

## 12. Objections and Upstream Blockers

- Stated objections: none found. No RISC-V issue or PR exists to carry objections.
- Technical blockers: none identified, but the library is Arm-specific by design (ARM_MATH_* macros, Helium/NEON intrinsics). A RISC-V vector path would be new code in an Arm-owned codebase.
- Organizational blockers: Arm owns and maintains the project, and is not a RISE member. Arm has no documented incentive for RISC-V. Policy on non-Arm ports is not documented.
- Acceptance probability: Data not available. No evidence of any upstream request or decline.

## 13. Readiness Assessment

- **Color:** orange (no-upstream-ci: no distro package, so neither distribution floor nor downstream-only applies; not optimization-absent because the project is not treated as optimization-purpose)
- **Release provider:** none

Justification: Step 0 does not apply because CMSIS-DSP ships compiled C and native wheels. Upstream CI covers only x86_64 Linux, native Arm64 Linux, Windows and Windows on Arm, with no riscv64 or QEMU job in the 7 files under [.github/workflows](https://github.com/ARM-software/CMSIS-DSP/tree/main/.github/workflows), so Step 1 gives orange. Nothing lifts it: there is no riscv64 wheel on [PyPI cmsisdsp](https://pypi.org/pypi/cmsisdsp/json) or the RISE index, and no Ubuntu 26.04 package. Nothing makes it red either: the HOST=ON generic C path is plausibly buildable but unverified, and there is no evidence of breakage. The grey-unknown case does not apply because the CI evidence and the downstream Nuclei NMSIS-DSP port make this a known no-CI case. Judgment call: the project is treated as not optimization-purpose, since a plain-C DSP function library delivers a standard API. If it were treated as optimization-purpose, the optimization level would be absent (no RVV, no riscv code) and the cap would also be orange, so the color would not change.

Pending work that could change the grade: none upstream targets RISC-V. Open issue #193 and open PR #332 concern Arm ARM_MATH_DSP guards, not RISC-V. RISE involvement: none; Arm is not a RISE member and RISE blog posts and repos do not mention CMSIS-DSP. Downstream work exists only as the Nuclei NMSIS-DSP fork. Evidence gaps: GitHub release asset names are not available, the Arch RISC-V index is not verified, and the gh-pages and bigfft branches were not inspected. Facts are dated 2026-12-04.

## 14. Investment Analysis

RISE check: no RISE blog post, repository, runner use or funded work for CMSIS-DSP was found. The [RISE blog feed](https://riseproject.dev/feed/) lists 11 recent posts, none about CMSIS-DSP; the SpeexDSP and SALTyRN posts contain no "cmsis" match. The site has no result for CMSIS. Not verified: older posts beyond the feed. No existing work is double-counted below. Effort figures are planning estimates, not derived from research findings [NEEDS VERIFICATION].

### 14.1 Functional Enablement

Validate a native riscv64 build and the test suite with HOST=ON and DISABLEFLOAT16 variants, record toolchain minimums, and fix failures. The test framework targets Arm FVP, so a host-runnable test path may be needed.

### 14.2 Performance Optimization

Today riscv64 runs scalar C only. Options are AUTOVECTORIZE=ON measurement, and RVV kernels for hot functions (FFT, filters, matrix). Arm NEON is intrinsics-based, so a Neon-to-RVV translation is a candidate approach; RISE has published work on LLM-assisted [Neon to RVV translation](https://riseproject.dev/2026/07/27/saltyrn-turning-neon-kernels-into-fast-verified-rvv-code-with-llms/), though it does not mention CMSIS-DSP. Upstream acceptance of RVV code is unknown, and the Nuclei NMSIS-DSP fork may be a reference [NEEDS VERIFICATION].

### 14.3 CI/CD Infrastructure

Add a riscv64 job (native runner or QEMU user-mode) to a fork or upstream workflow. Upstream hosts CI on GitHub Actions; no riscv64 runner is used today.

### 14.4 Ecosystem Enablement

Publish riscv64 wheels for the `cmsisdsp` Python package via the RISE wheel builder, which currently does not list it. NumPy riscv64 manylinux wheels are blocked on numpy/numpy#30216.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Verify riscv64 HOST=ON build and tests, document recipe | 2 | Chip vendor / community | High |
| CI/CD | riscv64 CI job (QEMU or native) | 2 | Chip vendor | High |
| Ecosystem | riscv64 cmsisdsp wheel via RISE wheel builder | 1 | RISE / community | Medium |
| Performance | Measure AUTOVECTORIZE=ON on riscv64 hardware | 2 | Chip vendor | Medium |
| Performance | RVV kernels for hot functions, upstream engagement with Arm | 12 to 24 | Chip vendor | Low |

## 15. References

- [CMSIS-DSP repository](https://github.com/ARM-software/CMSIS-DSP)
- [CMSIS-DSP documentation](https://arm-software.github.io/CMSIS-DSP/)
- [CMSIS-DSP GitHub workflows](https://github.com/ARM-software/CMSIS-DSP/tree/main/.github/workflows)
- [CMSIS-DSP issue #193](https://github.com/ARM-software/CMSIS-DSP/issues/193)
- [CMSIS-DSP PR #332](https://github.com/ARM-software/CMSIS-DSP/pull/332)
- [CMSIS-DSP releases](https://github.com/ARM-software/CMSIS-DSP/releases)
- [PyPI cmsisdsp JSON](https://pypi.org/pypi/cmsisdsp/json)
- [RISE PyPI simple index for cmsisdsp](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/cmsisdsp/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [Ubuntu resolute package search for CMSIS-DSP](https://packages.ubuntu.com/search?keywords=CMSIS-DSP&suite=resolute&searchon=names&section=all)
- [Arch Linux RISC-V package site](https://archriscv.felixc.at/)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog feed](https://riseproject.dev/feed/)
- [RISE: SALTyRN Neon to RVV](https://riseproject.dev/2026/07/27/saltyrn-turning-neon-kernels-into-fast-verified-rvv-code-with-llms/)
- [numpy/numpy#30216](https://github.com/numpy/numpy/issues/30216)
- [Nuclei NMSIS-DSP changelog](https://nuclei-software.github.io/NMSIS/dsp/changelog.html)
- [pulp-dsp](https://github.com/mandulaj/pulp-dsp)
