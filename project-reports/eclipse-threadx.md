---
title: Eclipse ThreadX
parent: Project Reports
color: blue
dependencies:
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: riscv-gnu-toolchain
    relation: build-dependency
    criticality: critical
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: Ninja
    relation: build-dependency
    criticality: optional
  - name: QEMU
    relation: test-dependency
    criticality: critical
---

{% include dependency-graph.html slug="dependencies" subset="eclipse-threadx" %}

# Eclipse ThreadX

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** blue<br/>
**Scope:** RISC-V (riscv64/linux) support status for Eclipse ThreadX<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Eclipse ThreadX ([repository](https://github.com/eclipse-threadx/threadx)) is a C RTOS kernel. It has no runtime library dependencies and no JIT, SIMD, numerics, crypto, compression or allocator dependency. Its only manifest is a root CMakeLists.txt (cmake_minimum_required 3.13); there are no submodules and no FetchContent. The homepage listed in the tracking data, https://eclipse-threadx.github.io/threadx/, returns HTTP 404. Scope note: ThreadX is bare-metal. "riscv64/linux" in the header template means the riscv64 architecture; the port runs on bare metal or under QEMU virt, not as a Linux userspace program.

Governance:
- Eclipse Foundation open project (Eclipse IoT, id iot.threadx), state Incubating, per [projects.eclipse.org](https://projects.eclipse.org/projects/iot.threadx). Microsoft contributed Azure RTOS to the Foundation.
- CONTRIBUTING.md: governed by the Eclipse Foundation Development Process and the Eclipse IP Policy. Contributors need an Eclipse account and a signed ECA.
- License: MIT.
- CODEOWNERS is a single line, "@eclipse-threadx/admins". No MAINTAINERS file.
- The ThreadX Alliance launched 2024-10-08 and licenses the safety documentation package ([threadxalliance.org](https://threadxalliance.org)) [NEEDS VERIFICATION: single source].

Maintainers and contributors (from git author emails, local clone of 534 commits):
- Frederic Desbiens, Eclipse Foundation staff: 272 of 534 commits; de facto lead maintainer and release driver.
- Microsoft-era authors (Scott Larson 42, Stefan Wick 39, Tiejun Zhou about 37): commits end around 2022-12 to 2023.
- Since 2025-12: Akif Ejaz (14 commits, RISC-V CI and BSP work, personal email, employer not stated in the data), an Alibaba address (4), Francisco Manuel Merino Torres of Quintauris (3). Quintauris and SpacemiT are RISE members; ThreadX itself is not a RISE member ([riseproject.dev/members](https://riseproject.dev/members/)).
- 10xEngineers (akifejaz) reportedly collaborated with the ThreadX team on RV32/RV64 ports [NEEDS VERIFICATION: single secondary source].

Community stance on new ports: welcoming but discussion-first. CONTRIBUTING.md step 5 asks contributors to open a GitHub Discussions thread or post on the threadx-dev list before writing code. PRs target `dev`, new behaviour needs regression tests, and the ECA must be signed. No explicit RISC-V policy exists, but maintainers have merged community RISC-V PRs (QEMU virt, BPI-F3 BSP, CI infrastructure) and consolidated the RV32/RV64 ports in May 2026.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2020-09-30 | Earliest visible commit touching ports/risc-v32 and ports/risc-v64 (Scott Larson, Microsoft, "6.1 minor release"). The Azure RTOS import is dated 2020-05-11, so the true first RISC-V commit may be earlier; local history is truncated. | local git clone of [threadx](https://github.com/eclipse-threadx/threadx) |
| 2020-10-27, 2021-12-13, 2022-10-11 | Issues #44, #152, #213 request a RISC-V GNU port; all closed. PR #153 (2021-12-13) closed unmerged. | [issue #44](https://github.com/eclipse-threadx/threadx/issues/44) |
| 2024-10-25 | PR #416 "riscv: add riscv qemu virt support and fix fs bit error in mstatus" opened by Jer6y; merged 2025-02-13; first release v6.4.2 (CHANGELOG: "Added port supporting RISC-V QEMU virtual environments", 18/03/2025). | [PR #416](https://github.com/eclipse-threadx/threadx/pull/416) |
| 2024-06-23 | PR #395 "Fix FPU problem and add basic RISC-V64 support" closed unmerged. | [PR #395](https://github.com/eclipse-threadx/threadx/pull/395) |
| 2025-12 | Roadmap issues #483 (harden RV64 GNU port), #484 (RV32 GNU port), #485 (RV32 QEMU example), #486 (ISA extensions) closed 2025-12-15 (closed_at date unconfirmed). | [issue #483](https://github.com/eclipse-threadx/threadx/issues/483) |
| 2026-02-05 | PR #496 "Improve RV64/GNU port robustness, portability, and CSR handling" merged; first release v6.5.0.202601_pre. | [PR #496](https://github.com/eclipse-threadx/threadx/pull/496) |
| 2026-02-24/25 | PR #490 RV32 port layer, PR #492 RV32 QEMU example, PR #501 dead-code removal in riscv64/gnu merged. | [PR #490](https://github.com/eclipse-threadx/threadx/pull/490) |
| 2026-03-04 | PR #500 XuanTie E906 and PR #502 RV32 Clang port merged. RVV support commits for RV64 by an Alibaba-address author (2026-03-04, 2026-04-07). | [PR #502](https://github.com/eclipse-threadx/threadx/pull/502) |
| 2026-04-14 | PR #508 "Feature/rv64 rvv support" merged. | [PR #508](https://github.com/eclipse-threadx/threadx/pull/508) |
| 2026-05-13 | PR #522 fixes MPIE/MIE cleared before mret (issue #517); first release v6.5.1.202602_rel. | [PR #522](https://github.com/eclipse-threadx/threadx/pull/522) |
| 2026-05-19 | PR #526 QEMU regression BSP, build scripts and CI for RV32/RV64 merged. | [PR #526](https://github.com/eclipse-threadx/threadx/pull/526) |
| 2026-05-25/27 | PR #531 BPI-F3 (SpacemiT K1) BSP, PR #534 ULONG reverted to 4 bytes, PR #535 CORE-V MCU port, PR #536 RV32/RV64 consolidation merged. | [PR #536](https://github.com/eclipse-threadx/threadx/pull/536) |
| 2026-09-09/10 | PR #549 lazy FPU stacking for RV64, PR #698 RV64 spec compliance, PR #708 trap frame fix, PR #717 RISC-V regression suite enabled in CI; first release v6.5.2.202603_rel. | [PR #717](https://github.com/eclipse-threadx/threadx/pull/717) |
| 2026-09-30 | PR #787 Erbium (OpenHW CORE-ET) example added to RV64 GNU port. | [PR #787](https://github.com/eclipse-threadx/threadx/pull/787) |
| 2026-12-01 | PR #843 workflow that runs the Erbium example in CI merged; unreleased. Issue #788 still open. | [issue #788](https://github.com/eclipse-threadx/threadx/issues/788) |
| open | PR #859 "Adds SMP functionality for RISC-V" is open; whether it targets RV64 was not checked. | [PR #859](https://github.com/eclipse-threadx/threadx/pull/859) |

Is it fully upstream? Yes. The RV64 GNU port lives in the upstream repository at ports/risc-v64/gnu, with common code in ports/risc-v_common. No out-of-tree patches were found. Several fixes merged to dev are not in the latest tag: PR #799 (MISRA stack-address truncation, merged 2026-10-13) was not found in v6.5.2.202603_rel and was not found in v6.5.2.202603b_rel [NEEDS VERIFICATION]; PR #843 postdates the last local commit (2026-11-01).

## 3. Upstream Support Tier

No formal platform tier policy exists (no PLATFORMS.md or SUPPORT.md). The only policy is the Release Model and Support Policy (copy in eclipse-threadx/rtos-docs-asciidoc, content not verified) [NEEDS VERIFICATION]: quarterly releases since September 2025, trunk-based development, no LTS branches, no backports, hotfix releases only for security or serious build/test issues.

De facto tiers by CI: Arm ports are gated by gcc_check, clang_check, ci_cortex_m and r52_fvp. The RISC-V kernel is regression-tested on QEMU by the `riscv` job. The kernel and SMP have a 99% line coverage floor, but RISC-V jobs skip coverage. CONTRIBUTING says build-only checks do not establish runtime correctness.

| Aspect | amd64 | arm64 / Arm | riscv64 |
|---|---|---|---|
| Port in tree | Linux/Win simulator ports | Many Cortex-A/M/R ports | ports/risc-v64/gnu |
| Regression CI on push/PR | Yes, with coverage | Yes, Cortex-M under QEMU, Cortex-R52 on FVP (conditional) | Yes, under QEMU, no coverage |
| GCC compile check | Yes | Yes (gcc_check) | No, deliberately excluded ([issue #681](https://github.com/eclipse-threadx/threadx/issues/681)) |
| Native hardware runner | Not applicable | Not found | None; [PR #505](https://github.com/eclipse-threadx/threadx/pull/505) (BPI-F3 CI) closed unmerged |
| Official binary releases | Data not available: GitHub release assets not verified | Same | Same |

## 4. Technical Architecture and RISC-V-Specific Subsystems

ThreadX is an RTOS kernel; architecture-specific code is the port layer (context switch, interrupts, scheduler, timer tick). There is no JIT, no SIMD dispatch and no crypto in the kernel. The identifier "vfloat32m1_t" does not appear in the tree, so there are no RVV compute kernels.

ports/risc-v64/gnu (read from the clone at HEAD b2868c3, 2026-11-01): 8 assembly files in src/, 2,343 lines, none are stubs (grep for TODO, "not implemented" and "stub" found nothing): tx_initialize_low_level, tx_thread_stack_build, tx_thread_context_restore (594 lines), tx_thread_context_save, tx_thread_system_return, tx_thread_interrupt_control, tx_thread_schedule, tx_timer_interrupt. inc/tx_port.h is 484 lines. RV32 GNU has the same 8 files (1,722 lines), plus an IAR RV32 port (1,714 lines) and a Clang RV32 port that reuses the GNU sources.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Context save/restore, scheduler, tick (assembly) | Simulator port, not hand assembly | Hand-written per core | Hand-written assembly, complete |
| FP state | Not applicable | Per-port | F/D saved with fsd/fld; frame 528 bytes with FP, 256 bytes without; lazy stacking skipped when mstatus.FS is Off (PR #549) |
| Vector state | Not applicable | Not applicable | RVV context save/restore under `__riscv_vector` (v0-v31, vstart, vtype, vl, vcsr); stack sized from vlenb; no compute kernels |
| Privilege mode | Not applicable | Not applicable | M-mode default; S-mode via TX_RISCV_SMODE |
| Bit-manipulation (Zba/Zbb) | Not applicable | Not applicable | Not used in kernel; grep for sh1add, clz, ctz found nothing |

ISA requirements (readme_threadx.txt, enforced in tx_port.h): ISA string must include Zicsr; ABIs lp64d, lp64f, and lp64 only without F/D; lp64q unsupported; V optional. The Erbium example builds rv64imc_zicsr_zifencei with soft-float lp64.

Data model: LONG/ULONG are intentionally 32-bit on RV64 (LLP64-like, per the tx_port.h comment); pointers stored in VOID* fields for timer extensions. This is the root of issues #628 and #744 (section 11). PR #534 reverted an earlier 8-byte ULONG that caused misalignment; a Microsoft Q&A thread had raised NetX concerns about 8-byte ULONG on RV64 ([Q&A](https://learn.microsoft.com/en-us/answers/questions/1759405/threadx-port-riscv-64-compatible-with-netx)).

Boards and BSPs for RV64: qemu_virt, erbium, bananapi-f3 (SpacemiT K1, S-mode, loaded at 0x00200000). A PolarFire SoC user reported issue #517. SMP: ports_smp has no risc-v64 port, so THREADX_SMP does not apply to riscv64 until PR #859 lands.

## 5. Build System, Cross-Compilation, and Toolchain

Build is CMake (min 3.13) with Ninja, cross-compiling with `riscv64-unknown-elf-gcc`. Toolchain file cmake/riscv64_gnu.cmake sets `-g -march=rv64gc -mabi=lp64d -mcmodel=medany`; cmake/riscv64-unknown-elf.cmake sets the compiler and binutils names, debug `-Og -g -ggdb3`, release `-O3`.

Library and QEMU demo (readme_threadx.txt):

    cmake -Bbuild -GNinja -DCMAKE_TOOLCHAIN_FILE=cmake/riscv64_gnu.cmake .
    cmake --build ./build/

Banana Pi F3 (S-mode):

    cmake -Bbuild -GNinja -DCMAKE_TOOLCHAIN_FILE=cmake/riscv64_gnu.cmake -DTX_USER_FILE="" -DTX_RISCV_SMODE=ON .

QEMU demo run: `qemu-system-riscv64 -nographic -smp 1 -bios none -m 128M -machine virt -kernel kernel.elf`. Tests use the same command with a 120 s per-test timeout; the BSP exits through the sifive_test device. A `check-functional-riscv64` target needs Python3, riscv64-unknown-elf-gdb (or gdb-multiarch) and qemu-system-riscv64.

CMake options: THREADX_SMP (default OFF), TX_RISCV_SMODE (default OFF), TX_USER_FILE, THREADX_CUSTOM_PORT. The README documents only a Cortex-M4 build and says CMake "3.0 or later", which is stale against the root CMakeLists.txt (3.13).

Toolchain versions: the repo states no minimum GCC or Clang version and no reason for one. CI pins riscv-collab/riscv-gnu-toolchain release 2026.04.26, asset riscv64-elf-ubuntu-24.04-gcc.tar.xz, SHA256 4a66a329653c9cfb869b826cae6d70c603bedcc1e13d419d3e3e92b99e0816b1, extracted to /opt/riscv. The GCC version inside it is unknown (release page not verified). No riscv64 Clang toolchain file exists; Clang files are RV32 only (clang-18 --target=riscv32). The riscv-collab toolchains are built --disable-multilib (ilp32d/lp64d), which is why soft-float targets need a multilib toolchain; the Erbium build uses lp64 with -nostdlib for that reason.

Known build issues from commits: an rv64imac ISA string without Zicsr gave a wall of "unrecognized opcode" errors before PR #698 added a single diagnostic; newlib `_impure_ptr` out of R_RISCV_HI20 range for `time()` left 2 of 95 regression tests unlinkable before later fixes (PR #708 commit message). TX_64_BIT does not build for the POSIX layer (issue #628). No Dockerfile exists in the repo.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | riscv64 status | Evidence |
|---|---|---|
| Kernel, threads, interrupts, timer | Complete | assembly files above; 480 RV64 regression tests pass in CI |
| FPU (F/D) | Supported, lazy stacking | [PR #549](https://github.com/eclipse-threadx/threadx/pull/549); issues #389 and #315 closed |
| Vector (RVV) context | Supported | [PR #508](https://github.com/eclipse-threadx/threadx/pull/508) |
| S-mode | Supported (build option) | TX_RISCV_SMODE |
| Stack checking, event trace, notify-disable configs | Built and tested (five configurations) | run.sh configurations |
| MISRA build | Fixed for stack address truncation, fix unreleased | [issue #744](https://github.com/eclipse-threadx/threadx/issues/744), PR #799 |
| POSIX layer | Does not work on 64-bit ports | [issue #628](https://github.com/eclipse-threadx/threadx/issues/628) |
| SMP | Not in tree; PR #859 open | [PR #859](https://github.com/eclipse-threadx/threadx/pull/859) |
| Native riscv64 execution | Not tested; QEMU only | regression_template.yml |

Functional gaps: POSIX layer on RV64; SMP. Performance gaps: Data not available. No benchmark figures (cycle counts, context-switch times, throughput) were found in GitHub issues, PRs or the RISE blog index. Not verified: whether benchmarks exist outside these sources [NEEDS VERIFICATION]. PR #549 states it "reduces context switch overhead" for non-FP threads but contains no timing numbers. Security hardening gaps: Data not available for RV64-specific hardening (PMP is named in the RISC-V-first roadmap per an [Eclipse newsroom item](https://newsroom.eclipse.org/node/43970), [NEEDS VERIFICATION: single excerpt]). NaN and floating-point semantics: no NaN-related issues were found; the FP bugs found were context-save bugs (issues #389, #315), both closed.

## 7. CI/CD Infrastructure

riscv64 CI exists. Job `riscv` in [regression_test.yml](https://github.com/eclipse-threadx/threadx/blob/master/.github/workflows/regression_test.yml) calls regression_template.yml with install_script ./scripts/install_riscv.sh, build_script ./scripts/build_tx_riscv.sh, test_script ./scripts/test_tx_riscv.sh, cmake_path ./test/tx/cmake/riscv, skip_deploy true, skip_coverage true. Triggers: workflow_dispatch, push to master and dev, pull_request to master and dev; no schedule, no paths filter.

Runner: `ubuntu-24.04`, GitHub-hosted x86_64. riscv64 is cross-compiled and emulated under QEMU. No RISE runner and no native riscv64 hardware is used; none was found tied to RISE.

Steps: checkout with submodules; install (10 min timeout) installs qemu-system-misc, ninja-build, cmake via apt and downloads the pinned riscv32 and riscv64 toolchain tarballs; build (15 min) runs riscv32 then riscv64; test (60 min) runs ctest with CTEST_PARALLEL_LEVEL=4, `--timeout 1000 --repeat until-pass:2`. Configurations: default, optimized (-O2), disable_notify_callbacks, stack_checking, stack_checking_rand_fill and trace builds.

Test count: gcc_check.yml comments say 955 tests run under QEMU; PR #717 reports 475 (RV32, 5x95) and 480 (RV64, 5x96) on a local run with 0 failures, which sums to 955 (consistent). PR #773 later added an -O2 configuration and trace test: RV64 97/97, RV32 96/96. The suite was not independently run.

Coverage is off because the bare-metal BSP has no `_open`, so gcov cannot write .gcda files. gcc_check.yml excludes RISC-V deliberately (issue #681). The Erbium example CI workflow (PR #843, merged 2026-12-01) is not in the clone read (master as of 2026-11-01), so its content is not verified [NEEDS VERIFICATION].

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Regression on push/PR | Yes, with coverage | Cortex-M under QEMU; R52 FVP conditional | Yes, QEMU, no coverage |
| Runner | ubuntu-24.04 x86 | x86 with emulation or FVP | ubuntu-24.04 x86 with QEMU |
| Native hardware | Yes (host) | Not found | None |
| GCC compile check | Yes | Yes | Excluded |

## 8. Distribution and Release Status

ThreadX is distributed as C source via GitHub tags and releases (v6.4.2_rel, v6.5.0.202601_rel 2026-03-06 tag date, v6.5.1.202602_rel 2026-06-08, v6.5.2.202603_rel 2026-10-02, v6.5.2.202603b_rel 2026-11-01). Release provider is upstream (source).

Checked and not found:
- GitHub release assets: not verified; release asset names are unknown [NEEDS VERIFICATION].
- PyPI: https://pypi.org/pypi/eclipse-threadx/json returned 404; no wheels.
- RISE wheel builder: 404 for eclipse-threadx.
- Ubuntu 26.04 (resolute): name search for "Eclipse ThreadX" returned no results. Candidate names such as python3-eclipse-threadx were not checked separately.
- Debian, Fedora, Arch, npm, Maven, OCI: Data not available; not verified, and not expected for a source RTOS.

To get a working riscv64 binary, a user must install a riscv64-unknown-elf toolchain (for example the pinned riscv-collab release), configure with cmake/riscv64_gnu.cmake and build the kernel into their own firmware image.

## 9. Dependencies

ThreadX has no runtime library dependencies; the critical dependencies are build and CI tools. Rows use Ubuntu 26.04 (resolute) riscv64 package versions. Data not available: transitive dependencies and upstream riscv64 issues for these dependencies.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| GCC | build-dependency, critical; riscv64-unknown-elf cross compiler | CI builds with the riscv-collab prebuilt, x86-hosted tarball; Ubuntu resolute riscv64 has gcc-riscv64-unknown-elf 14.2.0+19 | Via QEMU | Ubuntu resolute package | Tracked in project-reports/gcc.md |
| riscv-gnu-toolchain | build-dependency, critical; source of the CI compiler | Release 2026.04.26, ubuntu-24.04 x86 tarballs, SHA256 pinned | Not applicable | GitHub release tarballs, not a native riscv64 host build | Data not available: riscv64 issues not verified |
| CMake | build-dependency, critical; build system, min 3.13 | Ubuntu resolute riscv64: cmake 4.2.3-2ubuntu2 | Not applicable | Ubuntu resolute package | Tracked in project-reports/cmake.md |
| Ninja | build-dependency, optional; build generator | Ubuntu resolute riscv64: ninja-build 1.13.2-1 | Not applicable | Ubuntu resolute package | Data not available |
| QEMU | test-dependency, critical; qemu-system-riscv32/64 | Not applicable | CI runs all RISC-V tests under it | Ubuntu resolute riscv64: qemu-system-misc 1:10.2.1+ds-1ubuntu3 | Tracked in project-reports/qemu.md (QEMU is graded yellow there) |
| Python 3 | Indirect, build-time only; find_package(Python3 Interpreter) in example and test builds, and the functional test script | Not separately checked | Not assessed | Not assessed | Tracked in project-reports/python.md |

Deep dive: nothing in ThreadX depends on JIT, SIMD, numerics or crypto libraries. The only RISC-V-relevant risk is the CI compiler: the pinned toolchain is x86-hosted, so the project has not demonstrated building on a native riscv64 host. Recursion into GCC, QEMU and CMake is left to their own reports; these reports were not read in full here.

## 11. Known Bugs and Active Issues

(Section 10 omitted: ThreadX has no dependent package ecosystem.)

Issue details rest on issue summaries and git commit messages; GitHub comment threads are not verified [NEEDS VERIFICATION].

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#788](https://github.com/eclipse-threadx/threadx/issues/788) | Build and run the RISC-V64 Erbium example in CI | Open | Low | Opened 2026-09-30; PR #843 merged 2026-12-01 but the issue is still open. Three simulator tests (test_plic_race.c, test_plic_trap.c, test_uart_ticks.c). Erbium silicon expected Dec 2026 |
| [#681](https://github.com/eclipse-threadx/threadx/issues/681) | GCC port check skips the RISC-V ports | Open | Low | CI gap; both ports assembled 8/8 on 2026-08-24; regression_test.yml covers them (PR #722) |
| [#628](https://github.com/eclipse-threadx/threadx/issues/628) | POSIX compatibility layer does not work on 64-bit ports | Open | Medium | ULONG is 32-bit, message-queue pointers truncated; TX_64_BIT does not build; affects RV64 |
| [#744](https://github.com/eclipse-threadx/threadx/issues/744) | _tx_thread_create truncates stack start pointer under TX_MISRA_ENABLE | Open | Medium | Fix PR #799 merged 2026-10-13 but not found in a tag |
| [#517](https://github.com/eclipse-threadx/threadx/issues/517) | No interrupts after MIE/MPIE cleared before mret | Closed | High (correctness) | PolarFire SoC; fixed by PR #522, 2026-05-13 |
| [#389](https://github.com/eclipse-threadx/threadx/issues/389) | FPU support RISCV-64 | Closed | High (correctness) | tx_thread_schedule.S reset mstatus.FS to 0 in v6.4.1; closed "not planned" 2025-02-27; later addressed by PR #549 |
| [#520](https://github.com/eclipse-threadx/threadx/issues/520) | Regression tests cannot be generalized to other architectures | Closed | Medium | Volatile counters, pool sizing; PR #526, PR #773 |
| [#348](https://github.com/eclipse-threadx/threadx/issues/348) | RA modified when TX_ENABLE_EXECUTION_CHANGE_NOTIFY enabled | Closed | High (correctness) | Fixed by PR #696, 2026-09-03 |
| [#315](https://github.com/eclipse-threadx/threadx/issues/315) | FPU context save/restore per MSTATUS.FS | Closed | Medium | Not read in detail |

Correctness bugs fixed in 2026 from commit messages:
- PR #522: RV64 context restore cleared MPIE and MIE, so interrupts stayed disabled after mret.
- PR #696: `ra` clobbered in context save when execution-change notify was enabled.
- PR #708: RV64 trap frame size mismatch (520 vs 528 bytes) in the test BSP; 24 of 95 tests failed before the fix.
- PR #773: a timer counter spun forever at -O2 (non-volatile); RISC-V tests previously ran only at -O0.
- PR #549 stack slot 29 uninitialised, fixed in a follow-up.

No open RISC-V correctness or performance bug was found. This statement is not verified against all comment threads [NEEDS VERIFICATION].

## 12. Objections and Upstream Blockers

Stated objections: none found against RISC-V. Data not available: comment threads not verified. Issue #374-style abandonment was seen once: #389 closed as "not planned" for inactivity, and PR #153 and PR #395 closed unmerged before the 2025-2026 push.

Technical blockers:
- 32-bit ULONG on RV64 limits the POSIX layer (#628).
- No native riscv64 runner, so real-hardware behaviour is not gated; PR #505 (BPI-F3 hardware CI) was closed unmerged. A Google Slides deck describes hardware CI on Banana Pi F3 via a Cloud-V KernelCI/LAVA lab, [slides](https://docs.google.com/presentation/d/1TakbBtUTe_qYCGYsXj7HVQ_hBE0oPnwQ/htmlpresent) [NEEDS VERIFICATION: single secondary source].
- Coverage cannot be collected on bare-metal QEMU (no `_open`).

Organizational blockers: the project has a small active contributor base for RISC-V (a handful of named individuals); the Eclipse staff maintainer carries about half of all commits. Support policy has no LTS or backports. A list post says unsupported RISC-V platforms should contact commercial partners [NEEDS VERIFICATION: single excerpt].

Acceptance probability: high for further RISC-V changes. Maintainers have merged more than 30 RISC-V PRs since 2025-02 and the Eclipse newsroom item describes a "RISC-V-first" roadmap (PMP, SMP, hypervisor) [NEEDS VERIFICATION]. Contributors must follow the discussion-first and ECA process.

## 13. Readiness Assessment

- **Color:** blue
- **Release provider:** upstream
- **Optimization-purpose project:** no (no optimization level applies)

Justification: upstream CI [regression_test.yml](https://github.com/eclipse-threadx/threadx/blob/master/.github/workflows/regression_test.yml) job `riscv` runs on every push and PR to master and dev. It cross-compiles riscv64 (rv64gc/lp64d) with GCC and runs the regression suite under qemu-system-riscv64 (955 tests across RV32 and RV64 per [PR #717](https://github.com/eclipse-threadx/threadx/pull/717)), so it builds and tests, but on an x86 runner with QEMU and without coverage. ThreadX is an RTOS shipped as C source with a first-class ports/risc-v64/gnu port, so release_provider is upstream (source releases). No riscv64 binary release asset, distro package, PyPI wheel or RISE wheel was found, and GitHub release assets are not verified [NEEDS VERIFICATION], hence blue rather than green.

Pending work that could change the grade: open issue [#788](https://github.com/eclipse-threadx/threadx/issues/788) (Erbium RV64 example CI; workflow PR #843 merged 2026-12-01) and [#681](https://github.com/eclipse-threadx/threadx/issues/681) (GCC check skips the RISC-V ports, deliberately, since regression_test.yml builds them). Open issue [#628](https://github.com/eclipse-threadx/threadx/issues/628): the POSIX layer does not work on 64-bit ports, which affects RV64 but not the kernel. Nothing was found tying RISE to the project: no RISE blog post (titles and slugs scanned, bodies not individually read), no riseproject-dev repository for ThreadX, no RISE runner usage. Check GitHub release assets for riscv64 files.

## 14. Investment Analysis

RISE check: no RISE involvement or funding was found (blog slug scan, member list, riseproject-dev repo search, wheel builder). No work is therefore excluded as already covered by RISE. Effort figures below are estimates, not sourced from upstream.

### 14.1 Functional Enablement

- Make the POSIX layer work on 64-bit ports (#628) or document it as unsupported on RV64. This touches the ULONG model that the maintainers chose deliberately.
- Confirm that the #799 MISRA stack fix ships in a tagged release.
- Review PR #859 (RISC-V SMP) for RV64 applicability and test coverage.

### 14.2 Performance Optimization

No benchmarks exist. A context-switch and interrupt-latency benchmark on a real riscv64 core (for example BPI-F3 or Erbium silicon) is needed before any optimization is sized. Kernel code does not use Zba/Zbb; any gain from them is unmeasured.

### 14.3 CI/CD Infrastructure

- Add a native riscv64 hardware or emulated-system job (the earlier attempt, PR #505, was closed unmerged).
- Close issue #788 and verify that the PR #843 workflow runs Erbium tests.
- Coverage on bare-metal QEMU via semihosting or UART gcov dump.
- Reconcile gcc_check exclusion (#681), for example by adding RISC-V to the check.

### 14.4 Ecosystem Enablement

Not applicable; ThreadX has no package ecosystem. Companion middleware (NetX etc.) was not assessed: Data not available.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | POSIX layer on 64-bit ports (#628) | 3-4 | Upstream plus contributor | Medium |
| Functional | Verify #799 shipped in a release; track PR #859 SMP | 1 | Contributor | Medium |
| Performance | Context-switch and interrupt latency benchmark on real hardware | 2-3 | Contributor | Medium |
| CI/CD | Native riscv64 hardware or system-emulation job | 3-4 | Contributor, runner provider | High |
| CI/CD | Erbium CI follow-through (#788) and GCC check coverage (#681) | 1 | Upstream maintainer | Low |
| CI/CD | Coverage collection for bare-metal QEMU runs | 2 | Contributor | Low |

## 15. References

- [Eclipse ThreadX repository](https://github.com/eclipse-threadx/threadx)
- [regression_test.yml](https://github.com/eclipse-threadx/threadx/blob/master/.github/workflows/regression_test.yml)
- [Eclipse ThreadX project page](https://projects.eclipse.org/projects/iot.threadx)
- [Issue #44](https://github.com/eclipse-threadx/threadx/issues/44), [#483](https://github.com/eclipse-threadx/threadx/issues/483), [#517](https://github.com/eclipse-threadx/threadx/issues/517), [#520](https://github.com/eclipse-threadx/threadx/issues/520), [#628](https://github.com/eclipse-threadx/threadx/issues/628), [#681](https://github.com/eclipse-threadx/threadx/issues/681), [#744](https://github.com/eclipse-threadx/threadx/issues/744), [#788](https://github.com/eclipse-threadx/threadx/issues/788), [#389](https://github.com/eclipse-threadx/threadx/issues/389), [#348](https://github.com/eclipse-threadx/threadx/issues/348)
- [PR #416](https://github.com/eclipse-threadx/threadx/pull/416), [#490](https://github.com/eclipse-threadx/threadx/pull/490), [#496](https://github.com/eclipse-threadx/threadx/pull/496), [#502](https://github.com/eclipse-threadx/threadx/pull/502), [#505](https://github.com/eclipse-threadx/threadx/pull/505), [#508](https://github.com/eclipse-threadx/threadx/pull/508), [#522](https://github.com/eclipse-threadx/threadx/pull/522), [#526](https://github.com/eclipse-threadx/threadx/pull/526), [#536](https://github.com/eclipse-threadx/threadx/pull/536), [#549](https://github.com/eclipse-threadx/threadx/pull/549), [#717](https://github.com/eclipse-threadx/threadx/pull/717), [#787](https://github.com/eclipse-threadx/threadx/pull/787), [#859](https://github.com/eclipse-threadx/threadx/pull/859)
- [v6.5.0.202601_rel release notes](https://github.com/eclipse-threadx/threadx/releases/tag/v6.5.0.202601_rel)
- [Eclipse newsroom, RISC-V-first roadmap](https://newsroom.eclipse.org/node/43970)
- [threadx-dev v6.4.2 announcement](https://www.eclipse.org/lists/threadx-dev/msg00036.html)
- [Microsoft Q&A, ThreadX RISC-V64 and NetX](https://learn.microsoft.com/en-us/answers/questions/1759405/threadx-port-riscv-64-compatible-with-netx)
- [Hardware CI slides, Banana Pi F3](https://docs.google.com/presentation/d/1TakbBtUTe_qYCGYsXj7HVQ_hBE0oPnwQ/htmlpresent)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog](https://riseproject.dev/blog)
- [RISE Python wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [riscv-collab/riscv-gnu-toolchain](https://github.com/riscv-collab/riscv-gnu-toolchain)
- [Ubuntu package search, resolute](https://packages.ubuntu.com/search?keywords=Eclipse%20ThreadX&suite=resolute&searchon=names&section=all)
- [ThreadX Alliance](https://threadxalliance.org)
