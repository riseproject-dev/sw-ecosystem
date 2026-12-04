---
title: asmjit
parent: Project Reports
color: orange
dependencies:
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: LLVM
    relation: build-dependency
    criticality: optional
  - name: glibc
    relation: runtime-dependency
    criticality: critical
---

{% include dependency-graph.html slug="dependencies" subset="asmjit" %}

# asmjit

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange<br/>
**Optimization level:** absent<br/>
**Scope:** RISC-V (riscv64/linux) support status for asmjit<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

asmjit is a C++ library for emitting machine code at run time (JIT) or ahead of time. Per [asmjit.com](https://asmjit.com/), it has backends for X86/X86_64 (including AVX-512 and AMX) and AArch64. RISC-V is not mentioned on the site or in the [README](https://github.com/asmjit/asmjit). The repository also contains a "ujit" (Universal JIT) layer, which has x86 and AArch64 implementations only (uni_compiler_x86.cpp, uni_compiler_a64.cpp). License: Zlib (LICENSE.md, README and asmjit.com agree). Copyright (c) 2018-2025 Petr Kobalicek.

Governance: single-maintainer, author-led. The README "Authors & Maintainers" section lists only Petr Kobalicek. In the shallow history inspected (603 commits, HEAD c5e044a, 2026-11-25), about 533 of 603 commits come from three author-name variants of the same person (kobalicek 455, kobalicekp 53, Petr Kobalicek 25). The next contributors have 3 commits or fewer each. Recent external contributors (2025-12 to 2026-11) include Amir Khordadi (VirtMem/JitAllocator, 2026-11), Joan Karadimov (dllimport fix #542, 2026-11-25), Ramiro Polla (AArch64 fix #510, 2026-03-26), John Hogberg (#508, 2026-02-10). No corporate maintainer affiliation is identifiable from the repository or website. The history is shallow, so these counts are partial.

Foundation: none. asmjit.com mentions no governance model and no foundation membership. [riseproject.dev](https://riseproject.dev) does not mention asmjit, and the RISE [members page](https://riseproject.dev/members/) lists no asmjit entry (Premier: Alibaba Damo, Google, MediaTek, NVIDIA, Qualcomm, Red Hat, SiFive, Tenstorrent; General members listed separately).

Sponsors (asmjit.com): Shiguredo Inc. (monthly sponsor for several years), Erlang Ecosystem Foundation (one-shot), ZehMatt (one-shot, individual). The site states AsmJit "cannot be maintained nor developed without funding".

Community stance on new ports: [CONTRIBUTING.md](https://github.com/asmjit/asmjit/blob/master/CONTRIBUTING.md) says "Ports (requesting new AsmJit backends) can be reported as feature requests, but only by people that are willing to work on them as creating new ports takes a lot of time." In [#430](https://github.com/asmjit/asmjit/issues/430) the maintainer limits the long-term commitment to x86/x86-64 and AArch64 maintenance, with no new ports planned. Contract or sponsored work is the only path he offers ([#479](https://github.com/asmjit/asmjit/issues/479)).

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2020-03-03 | #280: a Libre-SOC MESA driver author asks "Any devs who'd like to get paid for RISC-V support in AsmJIT?". Maintainer sees no use for asmjit there; closed same day. | [#280](https://github.com/asmjit/asmjit/issues/280) |
| 2021-03-25/26 | #332 "About riscv": author wky9710 asks about a RISC-V backend modeled on x86. Maintainer advises starting from the AArch64 backend and the Assembler; instruction tables are the hard part. Author says they will start with the Assembler. | [#332](https://github.com/asmjit/asmjit/issues/332) |
| 2021-04-03 | Maintainer offers design help via Gitter. | [#332](https://github.com/asmjit/asmjit/issues/332) |
| 2022-04-21 | SpriteOvO asks for an update on #332; no reply. No code merged. | [#332](https://github.com/asmjit/asmjit/issues/332) |
| 2022-12-21 | #393 "RISC-V port" opened by pazamelin. Maintainer: "there is a work in progress to support RISC-V, but it's not done by me and I don't know the status." | [#393](https://github.com/asmjit/asmjit/issues/393) |
| 2023-03-25 to 04-05 | #404: alitariq4589 offers a RISC-V CI service (StarFive VisionFive2, HiFive Unleashed, or QEMU). Maintainer declines on 2023-04-04, saying he is not looking for another CI service and would test a future backend under QEMU first. | [#404](https://github.com/asmjit/asmjit/issues/404) |
| 2024-02-13 | #430 opened as the ports meta-issue (later titled "AsmJit Development Status & Sustainability"); #393 closed in its favor. #430 says: "RISC-V - Planned in the future, no commercial interest at the moment". | [#430](https://github.com/asmjit/asmjit/issues/430) |
| 2024-06-13 | PR #441 (LoongArch, not RISC-V) opened. Closed unmerged 2025-10-05 ("won't get merged in this state"). | [#441](https://github.com/asmjit/asmjit/pull/441) |
| 2025-04-25 | LiqinWeng comments on #441 that they plan to develop RISC-V support and asks how the hand-written isa_*.json database could be generated. Maintainer: the database is hand-written; generating it from official sources is hard. No code followed. | [#441](https://github.com/asmjit/asmjit/pull/441) |
| 2025-06-06 | #479: Ag-Cu says Bytedance wants to contribute. Maintainer: he never worked on RISC-V, the earlier attempt never produced a PR, "there is 0% progress at the moment". Closed 2025-06-28. | [#479](https://github.com/asmjit/asmjit/issues/479) |
| 2025-11-02 | Commit b56f417 (kobalicek) introduces the Arch::kRISCV32/kRISCV64 enum and is_arch_riscv helpers in environment.h, per git log -S on a shallow history, so earlier introduction is possible. Detection only. | asmjit repository at c5e044a |

Key contributors: no RISC-V contributor delivered code. Interested parties named in issues: wky9710 (individual), pazamelin (individual), Bytedance (via Ag-Cu), LiqinWeng (organization not stated).

Fully upstream: not applicable. No RISC-V backend exists upstream, and no RISC-V PR (open, merged or closed) was found. The only pull request matching "riscv", "riscv64" or "risc-v" is PR #441 (LoongArch). No commit matches "riscv", and `git log --grep=risc` shows no commits.

Not verified: issue details are paraphrased, not verbatim bodies [NEEDS VERIFICATION].

## 3. Upstream Support Tier

Formal tier policy: none published. No PLATFORMS.md, SUPPORT.md, MAINTAINERS, OWNERS or CODEOWNERS file exists in the repository. #430 gives the only statement: long-term commitment is x86/x86-64 and AArch64.

Evidence for riscv64: riscv64 is recognized as a host architecture and has one CI job (see Section 7). The job tests host builds of the x86/AArch64 code and cannot exercise RISC-V code generation. No official riscv64 release binaries exist (see Section 8).

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Code generation backend | Yes (x86/x64, incl. AVX-512, AMX) | Yes (AArch64, except SVE/SVE2) | None |
| Upstream stated commitment | Long-term maintenance | Long-term maintenance | "Planned in the future, no commercial interest" |
| CI | Yes (see Section 7) | Yes, native ubuntu-26.04-arm runner among others | One QEMU job, host build only |
| Release binaries | None found upstream (Releases page empty in capture) [NEEDS VERIFICATION] | None found upstream | None |

## 4. Technical Architecture and RISC-V-Specific Subsystems

No RISC-V code generation exists. The asmjit/ directory holds arm, axl, core, ujit and x86 only. No file named *riscv* or *rv64* exists, no .S file exists, and the db/ directory holds aarch32, aarch64, aarch64_sme and x86 ISA data with no RISC-V database. No file uses RVV intrinsics (vfloat32m1_t); the only "rvv" hit is a comment about the x86 VEX byte layout in x86_assembler.cpp. No RISC-V ISA extensions (RVV, Zba, Zbb, etc.) are used anywhere.

Size comparison at c5e044a: x86 has 32 files (about 60,045 lines); arm (AArch64 plus shared arm_*) has 34 files (about 23,254 lines); riscv64 has 0 files.

All RISC-V references found are scaffolding:

- asmjit/core/arch_traits.h: Arch::kRISCV32 = 3, kRISCV64 = 4; host arch selected from ASMJIT_TARGET_ARCH_RISCV.
- asmjit/core/arch_traits.cpp lines 63-65: the RISCV32/RISCV64 slots of the traits table are `no_arch_traits`, an explicit unimplemented placeholder.
- asmjit/core/environment.h: is_arch_riscv32/64 and is_family_riscv predicates.
- asmjit/core/build_defs.h lines 226-296: ASMJIT_TARGET_ARCH_RISCV is set from `__riscv` and `__riscv_xlen`; no RISC-V-specific code is selected by it.
- asmjit/core/environment_test.cpp: asserts is_family_riscv() is false for non-RISC-V environments.
- asmjit-testing/commons/asmjit_utils.h: strings "RISCV32" and "RISCV64".
- .github/ISSUE_TEMPLATE/01_bug_report.yml line 41: RISC-V listed as an architecture option.

Component comparison (full = hand-tuned, partial = intrinsics, scalar = C fallback, missing):

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Assembler / instruction encoder | Present | Present | Missing |
| Instruction database | Present | Present | Missing (no isa_riscv.json) |
| Builder / Compiler / register allocator (ra_pass) | Present | Present | Missing |
| Calling convention / func | Present | Present | Missing |
| Formatter / disassembly text | Present | Present | Missing |
| Emit helper | Present | Present | Missing |
| ujit uni_compiler | Present | Present | Missing |
| Arch traits | Present | Present | Missing (`no_arch_traits`) |
| Host detection | n/a | n/a | Scaffolding only |
| CPU feature detection | Not assessed | Not assessed | No RISC-V code found by grep |

Library on a riscv64 host: it builds and, per CI configuration, its generic tests are run there (run results not checked). Per build_defs.h lines 307-311, ASMJIT_NO_X86 and ASMJIT_NO_AARCH64 are auto-defined when the target does not match, so on riscv64 only the architecture-neutral core is usable by default. Emission for x86 and AArch64 targets works as a foreign backend; running generated code on riscv64 is not possible. The "foreign backend" statement is from reading build flags and was not tested.

## 5. Build System, Cross-Compilation, and Toolchain

Build system: CMake, `cmake_minimum_required(VERSION 3.24)`, C++20 (`cxx_std_20`, CMakeLists.txt line 451). The README states "AsmJit has no dependencies". No explicit GCC or Clang minimum version is stated in the repository. Other Linux CI jobs use clang-20, clang-21 and clang-22; the riscv64 CI job uses the unpinned clang package from the debian:unstable image.

No riscv64-specific build documentation exists. BUILDING.md, INSTALL, docs/, Dockerfile, toolchain files and cross-compilation files do not exist. The README points to the [build documentation](https://asmjit.com/doc/group__asmjit__build.html); not verified: its content. Neither CMakeLists.txt nor CMakePresets.json mentions riscv, rv64 or qemu.

The following commands are inferred from CMakeLists.txt and the CI matrix; they are not documented upstream and were not run.

Native build on riscv64 hardware, container or VM:

    cmake -S . -B build -DCMAKE_BUILD_TYPE=Release -DASMJIT_TEST=ON -DASMJIT_STATIC=ON
    cmake --build build -j$(nproc)

Presets: `cmake --preset release` or `cmake --preset debug` (set ASMJIT_TEST=ON and ASMJIT_STATIC=ON; release also enables interprocedural optimization).

Cross-compile (inference only, no toolchain file ships with the repo):

    cmake -S . -B build -DCMAKE_SYSTEM_NAME=Linux -DCMAKE_SYSTEM_PROCESSOR=riscv64 -DCMAKE_C_COMPILER=riscv64-linux-gnu-gcc -DCMAKE_CXX_COMPILER=riscv64-linux-gnu-g++ -DASMJIT_TEST=ON

Relevant CMake options (CMakeLists.txt lines 64-96): ASMJIT_EMBED, ASMJIT_STATIC, ASMJIT_TEST, ASMJIT_NO_X86, ASMJIT_NO_AARCH64, ASMJIT_NO_FOREIGN, ASMJIT_NO_JIT, ASMJIT_NO_TEXT, ASMJIT_NO_LOGGING, ASMJIT_NO_INTROSPECTION, ASMJIT_NO_BUILDER, ASMJIT_NO_COMPILER, ASMJIT_NO_UJIT. There is no RISC-V option. Link libraries are system ones only: c (or root on Haiku), pthread, and rt on Linux/NetBSD when shm_open is used.

QEMU usage: the upstream CI runs the build in a debian:unstable riscv64 Docker container under QEMU user-mode emulation (see Section 7). The in-container action.sh/action.py come from a separate build-actions repository. Not verified: the exact apt and cmake invocations.

Known build failures on riscv64: none found. No open or closed asmjit issue matches "riscv64 bug" or "riscv64 performance". Not verified: CI run results.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Emit machine code for the target ISA | Yes | Yes (no SVE/SVE2; recent extensions such as CSSC unsupported per #430) | No |
| Builder / Compiler (register allocation) | Yes | Yes | No |
| ujit universal JIT layer | Yes | Yes | No |
| Instruction formatting for target | Yes | Yes | No |
| Library builds on host | Yes | Yes | Yes (CI job configured; Ubuntu package exists) |
| Emit x86/AArch64 code from a riscv64 host | n/a | n/a | Foreign backend, not tested |

Functional gaps: asmjit cannot produce RISC-V machine code at all. Any program that relies on asmjit as a JIT or assembler for its own host (for example, to JIT on riscv64) gets no riscv64 JIT from it. The maintainer states the prerequisites: instruction tables (the hard part), then Assembler, then Builder/Compiler ([#332](https://github.com/asmjit/asmjit/issues/332)). The scale of an equivalent effort is indicated by AArch64 at about 23,254 lines and x86 at about 60,045 lines, plus the hand-written ISA JSON database.

Performance gaps: not applicable. There is no RISC-V code path to benchmark. Data not available: no riscv64 benchmark results are known; none appear in asmjit issues or the asmjit-testing/bench directory. Not verified: third-party riscv64 benchmark or performance data [NEEDS VERIFICATION].

Security hardening gaps: Data not available.

NaN / floating-point semantics: Data not available: no asmjit issue matches "riscv nan floating".

## 7. CI/CD Infrastructure

A riscv64 CI job exists in [.github/workflows/build.yml](https://github.com/asmjit/asmjit/blob/master/.github/workflows/build.yml) (line 132 in the clone at c5e044a, 2026-11-25). The workflows directory contains only build.yml and build-config.json. No .gitlab-ci.yml, Jenkinsfile, .cirrus.yml, Travis, AppVeyor, Azure or Circle config exists.

Matrix row:

    { title: "debian", host: "ubuntu-latest", arch: "riscv64", cc: "clang", conf: "Release", vm: "debian:unstable", defs: "ASMJIT_TEST=1" }

Details:

- Triggers: `push` and `pull_request`. No schedule, no workflow_dispatch. The row has no `if:` condition, so it runs on every trigger. fail-fast is false.
- Runner: ubuntu-latest, a GitHub-hosted x86_64 runner. This is not native riscv64 hardware and not a RISE runner. Emulation is QEMU via `docker/setup-qemu-action@v4` with `platforms: linux/riscv64`.
- Job name: "debian/riscv64, clang Release". One configuration only (Release); no Debug riscv64 row.
- Build step "Build & Test - Docker + QEMU": `docker run --rm ... --platform linux/riscv64 debian:unstable bash action.sh --source-dir=../source --config=../source/.github/workflows/build-config.json --compiler=clang ... --architecture=riscv64 --build-type=Release --build-defs="ASMJIT_TEST=1"`.
- Tests per build-config.json, all marked optional: asmjit_test_runner --quick, asmjit_test_environment, asmjit_test_emitters, asmjit_test_inst_info, asmjit_test_x86_sections, asmjit_bench_codegen --quick.
- Sibling emulated Debian rows: arm/v7 (line 131) and ppc64le (line 133), both clang Release.

What it proves: the library builds on riscv64 and the generic tests that exist there are configured to run. What it does not prove: any RISC-V code generation, since none exists. Not verified: live run results (green or red). The job is a Docker container under QEMU user-mode emulation, not a riscv64 VM.

RISE involvement: none found. None of the 40 posts on the [RISE blog](https://riseproject.dev/blog/) (2024-05-15 to 2026-11-23) mentions "asmjit", nor does its RSS feed. No riseproject-dev repository, issue or PR matches `asmjit`. Six code hits are tracking or report text (five in riseproject-dev/sw-ecosystem) plus one in riseproject-dev/python-wheels .github/workflows/build-docling-parse.yml; not verified: the content of that workflow [NEEDS VERIFICATION]. The [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/) does not list asmjit.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI present | Yes | Yes | Yes (one job) |
| Runner type | GitHub-hosted | Native (ubuntu-26.04-arm among others) | x86 runner with QEMU emulation |
| Compilers | clang-20/21/22, gcc and others per matrix | Per matrix | clang (debian:unstable package) |
| Configurations | Multiple | Multiple | Release only |
| RISE runner | No | No | No |

The amd64 and arm64 row detail is partial: only the matrix rows relevant to comparison were read.

## 8. Distribution and Release Status

Upstream binaries: none for riscv64. `git ls-remote --tags` lists no tags. The [releases page](https://github.com/asmjit/asmjit/releases) shows "There aren't any releases here" [NEEDS VERIFICATION]. No release assets with riscv64 are known.

PyPI: the project named "asmjit" on [PyPI](https://pypi.org/project/asmjit/) is not the C++ library. It is "pyasmjit" by Julian Hammer, an instruction latency and throughput benchmarking framework (AGPLv3), versions 0.1, 0.1.1, 0.1.2, each with only an sdist. No wheels, no riscv64 wheels. The RISE GitLab PyPI index for asmjit also lists only the same three sdists.

Distributions:

| Channel | riscv64 status |
|---|---|
| Ubuntu 26.04 (resolute) | Yes: libasmjit-dev 0.0~git20231115.1da9e4d-1build1, universe, Published (Launchpad API; packages.ubuntu.com listing also shows amd64 arm64 ppc64el riscv64 s390x). Source package published 2025-12-11. |
| Debian | Source package 0.0~git20231115.1da9e4d-1 in trixie, forky and sid (sources.debian.org). Another source lists versions -2~exp1 and -2~exp2 in experimental only; the two sources differ on Debian status [NEEDS VERIFICATION]. |
| Arch Linux RISC-V | Data not available: Arch Linux RISC-V package status. Not in main Arch x86_64 repos (archlinux.org package search lists none). |
| Fedora, others | Data not available. |

The Ubuntu/Debian package is a snapshot from 2023-11-15, while upstream HEAD is dated 2026-11-25, so the package is about three years behind. It is a development package built from the x86/x64 JIT library on a riscv64 host; it provides no RISC-V backend. Other binary names (libasmjit0, libasmjit, python3-asmjit) have no entries on resolute riscv64.

What a user must do: install libasmjit-dev on Ubuntu 26.04 riscv64 for a stale snapshot, or build from source with CMake 3.24+ and a C++20 compiler (see Section 5). Either way the result cannot emit RISC-V code.

## 9. Dependencies

asmjit has no third-party library dependencies. CMakeLists.txt contains no find_package, FetchContent, ExternalProject or add_subdirectory calls, and the clone has no 3rdparty directory. Link-time dependencies are system libraries only (libc, pthread, librt). The table below lists the direct dependencies specified for this report.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| CMake | Build dependency, critical. Version 3.24 or newer required. | Data not available. Used by upstream riscv64 CI inside the debian:unstable container. | Data not available | Data not available | Data not available |
| GCC | Build dependency, critical. C++20 required. | Data not available: no minimum version stated upstream; CI uses clang. | Data not available | Data not available | Data not available |
| LLVM | Build dependency, optional. Clang is the compiler used by the riscv64 CI job. | Clang from the debian:unstable image is used in CI; run results not checked. | Data not available | Data not available | Data not available |
| glibc | Runtime dependency, critical. Provides libc, pthread and librt (shm_open). | Part of the Ubuntu base system on riscv64 [NEEDS VERIFICATION]; not verified: its riscv64 status. | Data not available | Data not available | Data not available |

Deep-dive on JIT, SIMD, crypto or numerics dependencies: none exist. asmjit is itself the JIT/assembler library. No dependency has a recorded riscv64 issue. None of these is checked against a project report in this repository.

## 11. Known Bugs and Active Issues

No open RISC-V correctness or performance bug exists. No issue matches "riscv64 performance", "riscv64 bug" (open) or "riscv nan floating". The only RISC-V-related items are questions, offers and status threads:

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#430](https://github.com/asmjit/asmjit/issues/430) | AsmJit Development Status & Sustainability | Open, locked to collaborators 2026-01-21 | Informational | Meta-issue; RISC-V "planned in the future, no commercial interest at the moment" |
| [#479](https://github.com/asmjit/asmjit/issues/479) | Question about port status for RISC-V | Closed 2025-06-28 | Informational | "0% progress"; sponsorship path only |
| [#393](https://github.com/asmjit/asmjit/issues/393) | RISC-V port | Closed 2024-02-13 | Informational | Superseded by #430 |
| [#404](https://github.com/asmjit/asmjit/issues/404) | CI Service for RISC-V port | Closed 2023-04-05 | Informational | CI offer declined |
| [#332](https://github.com/asmjit/asmjit/issues/332) | About riscv | Closed 2021-03-26 | Informational | No code merged |
| [#280](https://github.com/asmjit/asmjit/issues/280) | MESA driver for Libre SoC could use parts of AsmJIT | Closed 2020-03-03 | Informational | Paid-support question |
| [#441](https://github.com/asmjit/asmjit/pull/441) | Add loongarch architecture support | Closed unmerged | Informational | Not RISC-V; carries the LiqinWeng comment |

Other issues that mention RISC-V ([#346](https://github.com/asmjit/asmjit/issues/346), [#232](https://github.com/asmjit/asmjit/issues/232), [#186](https://github.com/asmjit/asmjit/issues/186)) are probably passing mentions; not verified [NEEDS VERIFICATION].

Correctness bugs: none found for riscv64. The comments on #430 (two, both 2024-06-24) are hidden as resolved and their text was not visible.

## 12. Objections and Upstream Blockers

Stated objections: none to RISC-V as such. The maintainer's position in [#430](https://github.com/asmjit/asmjit/issues/430) is that there is "no commercial interest at the moment", and in [#479](https://github.com/asmjit/asmjit/issues/479) that he no longer adds ISAs in his free time.

Technical blockers: the instruction database is hand-written (per the maintainer in the #441 thread) and generating it from official sources is hard. Required work per the maintainer in [#332](https://github.com/asmjit/asmjit/issues/332): instruction tables, then Assembler, then Builder/Compiler. A RISC-V port would also need RV64GC plus the Zb* and RVV extensions in the database [NEEDS VERIFICATION: scope derived from the readiness analysis, not stated upstream].

Organizational blockers: single maintainer with no funding and no bandwidth. #430 states that without external backing the project "will remain in maintenance mode and can become unmaintained entirely". Contributions of new ports are accepted only from people willing to do the work (CONTRIBUTING.md). An earlier community RISC-V attempt (#332, #393) produced no PR. A LoongArch PR (#441) was closed as not mergeable in its state, which indicates a high quality bar for a new backend.

Acceptance probability: no estimate can be sourced. The maintainer has not refused a RISC-V port; he offers contract or sponsored work as the route ([#479](https://github.com/asmjit/asmjit/issues/479)) and invites sponsors to contact him privately. Unblocker: sponsorship or a funded contributor who delivers the instruction database and Assembler.

## 13. Readiness Assessment

- **Color:** orange (optimization-absent)
- **Release provider:** distro
- **Optimization level:** absent. There is no RISC-V backend: no assembler, instruction database, emitter or ujit compiler for riscv64 (the arch_traits slot is `no_arch_traits`). Only x86 and AArch64 backends exist. Closing the gap needs a full RISC-V instruction database (RV64GC plus Zb* and RVV) and an Assembler, then Builder/Compiler.

Justification: upstream [build.yml](https://github.com/asmjit/asmjit/blob/master/.github/workflows/build.yml) has a riscv64 job (debian:unstable, clang, ASMJIT_TEST=1, run under QEMU on an x86 runner), so the CI-based primary grade would be blue (released by Ubuntu, not upstream; run results and the optional test binaries not checked). asmjit exists to emit machine code for a target ISA and has no RISC-V target: the maintainer says "there is 0% progress" in [#479](https://github.com/asmjit/asmjit/issues/479) and "RISC-V - Planned in the future, no commercial interest" in [#430](https://github.com/asmjit/asmjit/issues/430). The optimization-absent cap therefore applies and the grade is orange. Release note: riscv64 is shipped only by Ubuntu 26.04 as libasmjit-dev (Nov 2023 snapshot), not by upstream, and PyPI "asmjit" is an unrelated project.

Pending work that could change the grade: no RISC-V PR exists. PR #441 (LoongArch) was closed unmerged. Bytedance (#479) and LiqinWeng (comment on #441, 2025-04-25) have expressed interest with no code delivered. The maintainer will do RISC-V only under contract or sponsorship. No RISE involvement was found (blog posts, riseproject-dev repositories, wheel builder). Caveats: issue details are paraphrased, not verbatim [NEEDS VERIFICATION]; not verified: riscv64 CI results and release assets. Judgment call: if a reviewer treats asmjit as non-optimization-purpose, the grade would be blue with a distro-provided release.

## 14. Investment Analysis

RISE has not funded or done any asmjit work that was found (see Section 7), so nothing below is already covered. Effort figures are estimates by the author, not sourced from upstream; no upstream sizing exists. The size reference points are the existing AArch64 backend (about 23,254 lines in 34 files) and x86 backend (about 60,045 lines in 32 files).

### 14.1 Functional Enablement

A RISC-V backend is the only functional item. Steps per the maintainer: ISA database (hand-written JSON, hard to generate), Assembler, then Builder/Compiler with register allocation, calling convention, formatter and emit helper; optionally the ujit layer. The maintainer offers to do this under contract or sponsorship ([#479](https://github.com/asmjit/asmjit/issues/479)), and recommends testing under QEMU first ([#404](https://github.com/asmjit/asmjit/issues/404)). This is a funded-development decision, not a porting task, because the code to port does not exist.

### 14.2 Performance Optimization

Not applicable until a backend exists. RVV and Zb* usage in generated-code helpers (for example in ujit) would be a follow-on. No baseline benchmark data exists.

### 14.3 CI/CD Infrastructure

An existing QEMU job covers host builds. A native riscv64 runner would be needed only once a backend exists to execute generated code. The maintainer declined an external RISC-V CI offer in 2023 ([#404](https://github.com/asmjit/asmjit/issues/404)) because of the cost of supporting multiple CI services, so any native CI should integrate into GitHub Actions rather than add a new service.

### 14.4 Ecosystem Enablement

asmjit has no package ecosystem of its own. Downstream projects that embed asmjit as a JIT would gain a riscv64 JIT only if the backend is built. Which downstream projects those are: Data not available.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Engage maintainer on a sponsored or contract RISC-V backend (scope, ISA subset, ownership) | 2 | RISE / sponsor | High |
| Functional | RISC-V ISA database (RV64GC, Zb*, RVV) | 8-16 (estimate) | Contractor or maintainer | Critical |
| Functional | Assembler, operand and emit helper | 8-12 (estimate) | Contractor or maintainer | Critical |
| Functional | Builder/Compiler, ra_pass, func, formatter | 8-12 (estimate) | Contractor or maintainer | High |
| Functional | ujit RISC-V compiler | 6-10 (estimate) | Contractor or maintainer | Medium |
| CI/CD | Run backend tests under QEMU, then native runner | 2-3 (estimate) | RISE | Medium |
| Performance | RVV/Zb* tuning of generated code | Not sized | TBD | Low |

## 15. References

- [asmjit repository](https://github.com/asmjit/asmjit)
- [asmjit homepage](https://asmjit.com/)
- [asmjit build documentation](https://asmjit.com/doc/group__asmjit__build.html)
- [CONTRIBUTING.md](https://github.com/asmjit/asmjit/blob/master/CONTRIBUTING.md)
- [build.yml CI workflow](https://github.com/asmjit/asmjit/blob/master/.github/workflows/build.yml)
- [Issue #430: AsmJit Development Status & Sustainability](https://github.com/asmjit/asmjit/issues/430)
- [Issue #393: RISC-V port](https://github.com/asmjit/asmjit/issues/393)
- [Issue #479: Question about port status for RISC-V](https://github.com/asmjit/asmjit/issues/479)
- [Issue #404: CI Service for RISC-V port](https://github.com/asmjit/asmjit/issues/404)
- [Issue #332: About riscv](https://github.com/asmjit/asmjit/issues/332)
- [Issue #280: MESA driver for Libre SoC could use parts of AsmJIT](https://github.com/asmjit/asmjit/issues/280)
- [Issue #346](https://github.com/asmjit/asmjit/issues/346), [Issue #232](https://github.com/asmjit/asmjit/issues/232), [Issue #186](https://github.com/asmjit/asmjit/issues/186) (other mentions, not verified)
- [PR #441: Add loongarch architecture support](https://github.com/asmjit/asmjit/pull/441)
- [asmjit releases page](https://github.com/asmjit/asmjit/releases)
- [PyPI asmjit](https://pypi.org/project/asmjit/)
- [RISE project](https://riseproject.dev)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog](https://riseproject.dev/blog/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [Ubuntu package search for asmjit (resolute)](https://packages.ubuntu.com/search?keywords=asmjit&suite=resolute&searchon=names&section=all)
- [asmkit-rs on docs.rs](https://docs.rs/crate/asmkit-rs/0.5.0) (unrelated Rust project with its own RISC-V backend)
- Local shallow clone of asmjit at commit c5e044a02494a0f01c2399940b7cd50e59880d67 (2026-11-25): CMakeLists.txt, CMakePresets.json, README.md, asmjit/core/*, .github/workflows/build.yml and build-config.json
