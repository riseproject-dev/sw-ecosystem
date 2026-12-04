---
title: NuttX
parent: Project Reports
color: blue
dependencies:
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: LLVM
    relation: build-dependency
    criticality: optional
  - name: CMake
    relation: build-dependency
    criticality: optional
  - name: GNU make
    relation: build-dependency
    criticality: critical
  - name: Rust
    relation: build-dependency
    criticality: optional
  - name: QEMU
    relation: test-dependency
    criticality: critical
  - name: OpenSBI
    relation: runtime-dependency
    criticality: optional
  - name: RustSBI
    relation: runtime-dependency
    criticality: optional
  - name: OpenLibm
    relation: runtime-dependency
    criticality: optional
  - name: NTFC
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="nuttx" %}

# NuttX

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** blue<br/>
**Scope:** RISC-V (riscv64/linux) support status for NuttX<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

NuttX is a POSIX-oriented real-time operating system hosted by the Apache Software Foundation ([nuttx.apache.org](https://nuttx.apache.org/), [repository](https://github.com/apache/nuttx)). The site footer states "registered trademarks or trademarks of The Apache Software Foundation" and copyright 2019-2026. It is licensed under Apache License 2.0 (Documentation/contributing/workflow.rst; non-Apache-2.0 code is described as "undesirable").

Scope claimed on the site: "15+ CPU Architectures", "300+ Hardware Boards", "1500+ Configuration Templates". The tree contains arm, arm64, avr, ceva, hc, mips, misoc, or1k, renesas, rh850, risc-v, sim, sparc, tricore, x86, x86_64, xtensa, z16 and z80 architecture directories. Third-party applications live in the separate apache/nuttx-apps repository; its contents were not reviewed.

Governance: the website describes the community as "an international group of volunteers". The [community members page](https://nuttx.apache.org/community-members) lists 22 PMC members. Junping Du is listed as Champion, Mentor, PMC, IPMC and Committer; no chair is named on that page. The Apache TLP graduation date and chair were not verified. Significant changes are discussed on dev@nuttx.apache.org, and work goes through GitHub PRs with CI; direct pushes are not allowed as a general rule (Documentation/contributing/workflow.rst).

Corporate contributors (commit counts from git log since 2024-10-01 up to 2025-04-14 on a stale clone; companies inferred from author email domains, not from an affiliation list) [NEEDS VERIFICATION]:

| Organization | Evidence |
|---|---|
| Xiaomi | 6273 commits by email domain; largest contributor (e.g. hujun5 458, Bowen Wang 434, Xiang Xiao 207, PMC) |
| Sony | 359 by domain; Alin Jerpelea (PMC) 313 |
| Espressif | 529 by domain; Tiago Medicci Serrano (PMC) 129 |
| ByteDance | 213 by domain; Chao An (PMC) 169 |
| Li Auto, TII (UAE), Unikie, Linumiz | 267, 196, 107, 91 by domain |
| Individuals | Marco Casaroli 1217, raiden00pl 1013, Alan Carvalho de Assis 216, Matteo Golin 229 |

There is no formal sponsor list. The "Trusted by" logos on the website are adopters (Sony, Fitbit, Xiaomi, PX4, Samsung, Espressif, NXP, Google, Motorola and others), not sponsors.

Stance on new ports: permissive. No written acceptance or removal criteria were found. Non-trivial work is discussed on the dev list and merged through PR. [INVIOLABLES.md](https://github.com/apache/nuttx) sets rules such as strict POSIX compliance and modular architecture. Third-party forks are not accepted.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2016-10-16 | First RISC-V commit 201a32cf8c by Ken Pettit: "Add support for the RISC-V architecture and configs/nr5m100-nexys4 board" | git log of apache/nuttx [NEEDS VERIFICATION] |
| 2016-10-21, 2016-10-27 | Follow-up commits touching arch/risc-v (1e40e03c7f, 912fe06a86); contents not read | git log |
| 2022-12-10 | Commit 4026f47b3b: CI excludes litex/arty_a7 | git log of apache/nuttx [NEEDS VERIFICATION] |
| 2023-10-20 | Commit e3003f691b: CMake RISC-V qemu-rv build | git log of apache/nuttx [NEEDS VERIFICATION] |
| 2024-01-22 | Commit cba993df85: risc-v/cmake Ubuntu stock toolchain | git log of apache/nuttx [NEEDS VERIFICATION] |
| 2024-04-18/19 | Commits e863e3dd37 and d59f9186ca: LLVM clang support and LLVM experimental extensions | git log of apache/nuttx [NEEDS VERIFICATION] |
| 2024-07-14 | Commit bba82bea89: CMake allows gcc-riscv64-unknown-elf for PROTECTED | git log of apache/nuttx [NEEDS VERIFICATION] |
| 2025-11-28 | Commit b95cfa1b14: crt0 added to LDELFFLAG | git log of apache/nuttx [NEEDS VERIFICATION] |
| 2026-10-24 | PR [#19774](https://github.com/apache/nuttx/pull/19774) merged: up_addrenv_fork() and POSIX fork() for RISC-V | PR page |
| 2026-11-18 | PR [#21865](https://github.com/apache/nuttx/pull/21865) merged: RustSBI firmware build for QEMU virt | PR page [NEEDS VERIFICATION] |
| 2026-12-03/04 | PR #22807 (Zba/Zbb/Zbs/Zbc options), #22821 (no compiler-generated vector code), #22776 (FPU state across signals) merged | PR page [NEEDS VERIFICATION] |

Key contributors (from PR pages): Marco Casaroli (fork), Shanks0224 (per-CPU area, FPU/CFI fix), PiyushPatle26 (TLB shootdown issue), reviewers xiaoxiang781216 (PMC), GUIDINGLI (PMC), acassis (PMC), michallenc (PMC), jerpelea (PMC).

Upstream status: fully upstream. All RISC-V code is in apache/nuttx; arch/risc-v supports 27 chip families (ab32vg1, allwinner-d1, bl602, bl808, c906, eic7700x, erbium, esp32c2/c3/c6/h2/p4, fe310, gd32vw55x, hpm6000, hpm6750, jh7110, k210, k230, litex, mpfs, qemu-rv, rp23xx-rv, rv32m1, sg2000, spacemit-k1x-rcpu) in both RV32 and RV64 variants (ARCH_RV32 / ARCH_RV64 in arch/risc-v/Kconfig).

Note on data: the HEAD commit of the reviewed tree is not pinned (candidates: ecf2ae77392988a1dbbc88854e3f97e19d65a13f, cc4c7730a4edaa23aab37180f5a8028414feb536, 2e2e3ce59752092342ef5d019e01671ff6b1a29c), and the date of cc4c7730a4 is inconsistent (2026-12-04 versus 2025-04-14). The later date is used here; the contributor counts in Section 1 come from a stale 2025 snapshot [NEEDS VERIFICATION].

## 3. Upstream Support Tier

Formal tier policy: Data not available. No PLATFORMS.md or SUPPORT.md exists; "tier" appears in Documentation .rst only in unrelated contexts. Documentation/platforms/index.rst lists all architectures and boards without tiers.

Evidence of support level:
- CI: riscv64 configurations are built on every pull request (Section 7).
- Release-blocking: Data not available (no policy found).
- Official binaries: none (NuttX ships source tarballs; Section 8).

| Aspect | amd64 (x86_64) | arm64 | riscv64 |
|---|---|---|---|
| arch/ files | 130 files, ~24k lines | 417 files, ~132k lines | arch/risc-v 1347 files, ~389k lines (includes RV32 and Espressif chips) |
| Board directories / defconfigs | 1 / 17 | 11 / 76 | 27 / 384 |
| Flagship QEMU board | not reviewed | not reviewed | rv-virt, 38 configs, 19 are 64-bit |
| Formal tier | none found | none found | none found |

Source: file and line counts from the repository tree. [NEEDS VERIFICATION] (single source for counts).

## 4. Technical Architecture and RISC-V-Specific Subsystems

NuttX is an RTOS, so there is no JIT or GC. Architecture-specific components found:

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Boot, exceptions, context switch | present | present | Full; hand-written assembly (riscv_exception_common.S 401 lines, riscv_macros.S 438 lines, M-mode and S-mode) |
| FPU context | not reviewed | not reviewed | Full; riscv_fpu.S (161 lines), F/D |
| Vector (RVV) context | n/a | not reviewed | Context save/restore only: riscv_vpu.S (159 lines) and riscv_macros.S (vsetvli e8,m8; vse8.v/vle8.v); opt-in via ARCH_RV_ISA_V, selected only by qemu-rv; no board defconfig sets it |
| MMU / address environments | not reviewed | not reviewed | Sv39; riscv_addrenv.c 1042 lines, fork support (PR 19774) |
| SMP | not reviewed | not reviewed | Partial: works (ksmp64, smp64) but open bugs and TODOs (Section 11) |
| Interrupt controllers | not reviewed | not reviewed | PLIC/CLIC and AIA (riscv_aplic.c, riscv_imsic.c) |
| PMP | n/a | n/a | riscv_pmp.c 744 lines |
| Misaligned access emulation | n/a | n/a | riscv_misaligned.c 618 lines |
| SBI firmware | n/a | n/a | nuttsbi, OpenSBI and RustSBI builds under arch/risc-v/src/sbi |
| libc string/memory routines | avx2 variants of memchr, memcmp, memmove | arch_makecontext.c, arch_mcount.c, similar set | 19 scalar assembly files (memcpy, strlen, strcmp, etc.) plus arch_setjmp.S, enabled by CONFIG_RISCV_STRING_FUNCTION (default n), GNU toolchain only; no RVV |
| libm | not reviewed | not reviewed | Scalar C; fmaf uses fmadd.s (PR 20553) |
| ELF loader | not reviewed | not reviewed | arch_elf.c, 798 lines, complete |
| Bit-manipulation | n/a | n/a | Zba/Zbb/Zbs/Zbc only as -march flags (Kconfig ARCH_RV_ISA_ZBA/ZBB/ZBS/ZBC); no hand-written Zb assembly |
| JIT | none | none | none |
| Runtime SIMD dispatch | none found | none found | none; selection is compile-time via Kconfig |

RVV: "vfloat32m1_t" does not occur in the repository, so there are no RVV intrinsics and no riscv_vector.h use. The rv-virt lvgl64_vector config relies on the nuttx-apps LVGL, not checked in detail.

Recent ISA work: PR #22882 (open) adds Zicbom, Zicboz, Zicbop, Zacas, Zihintpause and Zihintntl options; four precursor PRs (#22805, #22808, #22829, #22830) were closed unmerged on 2026-12-04 within minutes, apparently superseded by #22882.

## 5. Build System, Cross-Compilation, and Toolchain

Build commands (Documentation/platforms/risc-v/qemu-rv/boards/rv-virt/index.rst):

Make:

    ./tools/configure.sh rv-virt:nsh64
    make -j$(nproc)

CMake (Documentation/quickstart/compiling_cmake.rst; the doc example is rv-virt:nsh, 32-bit, so nsh64 is a substitution):

    cmake -B build -DBOARD_CONFIG=rv-virt:nsh64 -GNinja
    cmake --build build

CMake requires version 3.20. CMake works for FLAT configs, and for PROTECTED if CMake scripts exist. KERNEL configs build only the kernel image with CMake; the apps ROMFS must be prepared with the Makefile system. CI builds `CMake,rv-virt:smp` and `CMake,rv-virt:smp64`. There are no -DUSE_X=OFF style flags for riscv64; the only root option is NXTMPDIR, and features are selected through Kconfig.

Toolchain selection (arch/risc-v/src/cmake/Toolchain.cmake): with GNU, CMake looks for riscv-none-elf-gcc first (the xPack toolchain used by CI); otherwise riscv64-unknown-elf; riscv32-unknown-elf only with CONFIG_RISCV_TOOLCHAIN_GNU_RV32. With CONFIG_ARCH_TOOLCHAIN_CLANG it uses riscv64-unknown-elf-clang and llvm tools, and adds -fno-builtin.

Kconfig toolchain choices: RISCV_TOOLCHAIN_GNU_RV64 (default; GCC 5.2 or newer), GNU_RV32, CLANG (no version stated), and GNU_RV64ILP32 (Ruyisdk toolchain, GCC 13 or newer, experimental). The GCC 5.2 floor is only Kconfig help text; no reason is documented and no Clang minimum exists.

CI toolchain versions are inconsistent across the repository: the Dockerfile uses xPack riscv-none-elf-gcc 14.3.0-1, tools/ci/platforms/ubuntu.sh uses 14.2.0-3, the rv-virt documentation still states 13.2.0-2, and compiling_cmake.rst shows output from "GNU 10.2.0".

QEMU (documented):

    qemu-system-riscv64 -semihosting -M virt,aclint=on -cpu rv64 -smp <n> -bios none -kernel nuttx -nographic

-smp is for SMP builds and must equal CONFIG_NCPUS. For S-mode (kernel) builds remove `-bios none` because SBI is required. Vector config uses `-cpu rv64,v=true`. Networking configs need virtio-mmio devices and a disk image (see the rv-virt documentation).

| Extension | Minimum QEMU | Minimum OpenSBI |
|---|---|---|
| none | 6.2.0 | v1.0 |
| SSTC | 7.2.9 | v1.1 |
| AIA | 8.2.0 | v1.2 |

Known build failures: issue [#20154](https://github.com/apache/nuttx/issues/20154) (open, "error building for rv-virt:nsh64", body unread); closed historical issues #11341 and #11573 (stock Ubuntu gcc-riscv64-unknown-elf), #10594 (R_RISCV_HI20 relocation truncation), #9602 (zicsr extension required). The riscv64 CI uses an x86_64 host with the Docker image `ghcr.io/apache/nuttx/apache-nuttx-ci-linux` (ubuntu:22.04 base).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | riscv64 status |
|---|---|
| Flat, protected (pnsh64), kernel (knsh64) builds | Present in rv-virt configs |
| SMP | Present (smp64, ksmp64, netnsh64_smp); open bugs |
| Networking, virtio | Present (netnsh64, knetnsh64; virtio-mmio PRs #22072 merged, #22731 open) |
| Paging | knsh64_paging |
| fork() | Kernel builds with address environments (PR 19774, merged 2026-10-24); protected builds unaffected; tested on QEMU only |
| C++ (libcxx), Rust, Zig | libcxx64, leds64_rust, leds64_zig configs |
| RVV in kernel/apps | Context switch only; PR 22821 stops compiler from generating vector code |
| RVV-optimised libc/libm | Missing |
| Nested interrupts | Not supported (riscv_doirq.c:118 design note) |
| Non-zero boot hart | TODO (riscv_macros.S:412) |
| FPU setup on secondary harts | TODO (riscv_cpustart.c:114) |

Functional gaps: no architecture-level gaps found beyond the above. Performance gaps: no benchmark data was found and no RISC-V performance bug was identified [NEEDS VERIFICATION]. Delta from missing SIMD was not measured. Security hardening gaps: Data not available. NaN / floating-point semantics: no matching issues were found. An FPU state corruption bug on signals was fixed by PR [#22776](https://github.com/apache/nuttx/pull/22776) (merged 2026-12-04): master corrupted 200 of 200 iterations in a signal FPU test on QEMU rv64, the PR 0 of 200.

TODO density: about 10 TODO/FIXME hits in generic and qemu-rv RISC-V code; 212 in all of arch/risc-v, mostly Espressif-specific. arm64 and x86_64 together have about 57. No empty or placeholder stub files in the riscv64 path.

## 7. CI/CD Infrastructure

riscv64 CI exists in GitHub Actions only ([build.yml](https://github.com/apache/nuttx/blob/master/.github/workflows/build.yml), [arch.yml](https://github.com/apache/nuttx/blob/master/.github/workflows/arch.yml)). No .gitlab-ci.yml, Jenkinsfile or .cirrus.yml exists.

- Triggers: `pull_request` (opened, synchronize, reopened, ready_for_review), and `push` to `releases/*` and tags. No schedule or workflow_dispatch in build.yml. Draft PRs are skipped. It does not run on push to master (reading of the branches filter, not observed in a run).
- Runners: Linux job `runs-on: ubuntu-latest` (x86_64 hosted), in a Docker container. No self-hosted, ARM or riscv64 runner exists in any workflow.
- Matrix: build.yml lines 321-328 list risc-v-01 to risc-v-06. risc-v-07.dat exists in tools/ci/testlist but is not referenced in the matrix (rv-virt python, esp32p4 python/webpanel, gd32vw55x are therefore not built by this workflow).
- arch.yml selects builds from PR labels ("Arch: risc-v", "Board: risc-v").
- risc-v-05.dat covers rv-virt configs [a-c]* (citest, citest64); risc-v-06.dat covers rv-virt configs [d-z]* (nsh64, smp64, knsh64, netnsh64, ksmp64, libcxx64, leds64_rust, nsbi64 and others), excludes rv-virt:python, and adds the CMake builds of rv-virt:smp and smp64.
- Build step: `./cibuild.sh -c -A -N -R -S testlist/${{matrix.boards}}.dat`. The step installs ntfc==0.0.4 and clones apache/nuttx-ntfc-testing at release-0.0.2.
- Runtime testing: boards/risc-v/qemu-rv/rv-virt/configs/citest64/config.yaml sets `exec_path: 'qemu-system-riscv64'` and `exec_args: '-semihosting -M virt,aclint=on -smp 1 -bios none -nographic'`; run.sh runs `ntfc test`. tools/testbuild.sh:505-516 runs run.sh per config when RUN is set. A 32-bit citest counterpart uses qemu-system-riscv32. Only citest and citest64 were found to have run.sh. Whether citest64 executes and passes in current CI history was not checked; test execution is read from configuration only.
- The CI Docker image installs qemu-system-misc (Dockerfile line 518), which on Ubuntu provides the RISC-V QEMU binaries (binary names not confirmed).
- RISE runners: none. No RISE involvement was found (Section 12 and 13).

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Build in CI | x86_64-01 matrix group (listed in build.yml) | arm64-01 matrix group | risc-v-01 to 06, cross-compiled on x86_64 |
| Native runner | ubuntu-latest | none found | none |
| Runtime test | Data not available | Data not available | QEMU NTFC, citest64 only |
| Hardware CI | none | none found | none |

## 8. Distribution and Release Status

- GitHub releases: none. The [releases page](https://github.com/apache/nuttx/releases) says "There aren't any releases here". This rests on the releases web page only [NEEDS VERIFICATION]. Tags exist: nuttx-13.0.0, 13.0.1, 13.1.0, 13.1.1.
- [Apache dist](https://dist.apache.org/repos/dist/release/nuttx/): latest 13.1.1 contains apache-nuttx-13.1.1.tar.gz, apache-nuttx-apps-13.1.1.tar.gz and their .asc and .sha512 files. 12.13.0 has the same pattern. Source tarballs only.
- PyPI: https://pypi.org/pypi/nuttx/json and /simple/nuttx/ return HTTP 404. No package, so no riscv64 wheels. The RISE wheel builder index also returns 404 for nuttx.
- Ubuntu 26.04 (resolute): no "nuttx" package was found on packages.ubuntu.com; not fully verified [NEEDS VERIFICATION].
- Arch Linux RISC-V (archriscv.felixc.at): NuttX not listed.
- Dependency-graph data: Data not available.

To get a working binary, a user must build from source for a chosen board configuration (for example `rv-virt:nsh64`) with a RISC-V cross toolchain on any host (Section 5). There is no host-binary distribution, which is expected for an RTOS.

## 9. Dependencies

Not verified: riscv64 distro status for all rows (no dependency-graph data; Ubuntu 26.04 package status only partly known). Most third-party code is fetched at build time as source and cross-compiled; Python, Lua, wolfSSL, mbedTLS, LVGL and similar live in apache/nuttx-apps (not cloned).

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| GCC | build-dependency (critical) | Default toolchain; CI uses xPack riscv-none-elf-gcc 14.3.0-1 x86_64 cross | Used in all CI builds | xPack prebuilt releases (not verified further) | GCC 5.2 stated minimum (Kconfig text only) |
| LLVM | build-dependency (optional) | Clang via CONFIG_ARCH_TOOLCHAIN_CLANG; compiler-rt 17.0.1 default for libbuiltin; libcxx/libcxxabi for libxx | libcxx64 config exists; not verified in CI | not checked | 832 "riscv64" issues in LLVM generally; none specific to NuttX identified |
| CMake | build-dependency (optional) | Requires 3.20; CI builds rv-virt smp and smp64 | CI build only | not checked | n/a |
| GNU make | build-dependency (critical) | Primary build system | CI uses it | not checked | n/a |
| Rust | build-dependency (optional) | rustup target riscv64gc-unknown-none-elf in CI Docker image (line 106); leds64_rust config | build in risc-v-06 | not checked | n/a |
| QEMU | test-dependency (critical) | n/a (host tool, qemu-system-riscv64 from qemu-system-misc) | Used by citest64 | Docs: minimum 6.2.0; 7.2.9 SSTC; 8.2.0 AIA | Reported issues used QEMU 4.2.1 (#16272), 8.2.2 (#20582), 10.0.0 (#19713) |
| OpenSBI | runtime-dependency (optional) | Fetched as tarball (arch/risc-v/src/sbi/opensbi/Make.defs); nsbi64 config; docs minimum v1.0 | nsbi64 build only; not verified in CI beyond build | not checked | Upstream issues #433, #441, #220 open; none identified as blocking NuttX |
| RustSBI | runtime-dependency (optional) | Firmware build for QEMU virt (PR 21865 merged 2026-11-18); knsh64 with CONFIG_RUSTSBI | Not verified | not checked | Data not available |
| OpenLibm | runtime-dependency (optional) | openlibm 0.8.1 (libs/libm/openlibm/Make.defs); riscv supported upstream | Not verified | not checked | Closed issues #321, #262; no open riscv issue found |
| NTFC | test-dependency (optional) | Python test runner, ntfc==0.0.4 installed in CI | Runs citest64 (config only) | PyPI version pinned in CI | Test cases from apache/nuttx-ntfc-testing release-0.0.2 |

Other in-tree or fetched components, all architecture-independent C with 0 riscv64 issues found: dtc 1.7.0, tlsf, littlefs, ETL, minmea. Crypto (aes, chacha/poly1305, sha1/sha2, curve25519, rsa, blake2s, siphash, md5) is in-tree and generic. No JIT backend and no SIMD library in the core repository. Vendor blobs (bl_blob, esp-hal-3rdparty, nrfxlib, hal_renesas, Microchip wireless) are not relevant to riscv64 generally.

Recursion: OpenSBI, OpenLibm and LLVM compiler-rt have their own RISC-V support upstream; deeper recursion was not assessed. Data not available for riscv64 status of those in distros.

## 11. Known Bugs and Active Issues

Issue bodies were reviewed only for #20582, #19713 and #16272; other rows rely on issue titles [NEEDS VERIFICATION].

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#20582](https://github.com/apache/nuttx/issues/20582) | risc-v/SMP: Missing remote TLB shootdown allows access to a freed and reused page | Open (2026-10-11) | High, correctness | Local-only sfence.vma in riscv_unmap_pages(); reproduced on rv-virt:ksmp64, QEMU 8.2.2, OpenSBI 1.3, NuttX 13.0.1; reader on another hart read reallocated page data in 3 of 3 first runs. No Stage 1 PR yet |
| [#19713](https://github.com/apache/nuttx/issues/19713) | hartid and cpuid mismatch when CONFIG_ARCH_RV_CPUID_MAP is configured | Open (2026-08-06) | Medium, correctness | riscv_cpu_boot() gets mhartid where a logical CPU ID is expected on qemu-rv, eic7700x, bl808, sg2000, k210, k230, jh7110; MPFS is correct; design question open; no maintainer reply seen |
| [#16272](https://github.com/apache/nuttx/issues/16272) | qemu riscv64 bootup hang | Open (2025-04-27) | Medium | rv-virt:nsh64 prints only "ABC" on QEMU 4.2.1; disappears when adding a log in nx_start; old QEMU possibly the cause (unconfirmed) |
| [#20154](https://github.com/apache/nuttx/issues/20154) | error building for rv-virt:nsh64 | Open (2026-09-15) | Low | Body unread |
| [#20113](https://github.com/apache/nuttx/issues/20113) | New to this: trying to run on qemu under wsl | Open | Low | Help request |
| [#21499](https://github.com/apache/nuttx/issues/21499) | sched: O(n) ready-to-run insertion increases interrupt latency | Open (2026-11-05) | Medium | RISC-V relevance unconfirmed (body unread) |
| [#15177](https://github.com/apache/nuttx/issues/15177), [#15178](https://github.com/apache/nuttx/issues/15178) | RISC-V load access fault (kernel; nxsem_trywait) | Open (2024-12-13) | Medium | Bodies unread |
| [#12019](https://github.com/apache/nuttx/issues/12019) | riscv/cmake: protected mode issue | Open (2024-03-28) | Low | Body unread |
| [#11870](https://github.com/apache/nuttx/issues/11870) | CMake Support for The JH7110 Board | Open (2024-03-08) | Low | Feature request |
| [#9532](https://github.com/apache/nuttx/issues/9532) | Questions about netutils running rv-virt:netnsh64 on 12.1 | Open (2023-06-14) | Low | Question |

Issue totals: "riscv" matches 111 issues, "riscv64" matches 56 (only the first 50 of each were reviewed). Several other open issues match "riscv64" only by text (#17321, #15401, #18803, #14259, #9080) and are not RISC-V specific.

Recently closed correctness bugs: #19875 (CONFIG_RISCV_PERCPU_SCRATCH stack pointer mismatch, 2026-08-17), #19874 (uninitialized pagetable data, 2026-08-17), #19680 (orphan task with SMP affinity on nsh64_smp, 2026-08-04), #16808 (ostest signest on SMP protected rv-virt), #15170 (citest load access fault). No master tracking issue for riscv64 was found; not verified by reading issue bodies.

Open PRs of note: [#22834](https://github.com/apache/nuttx/pull/22834) (CONFIG_PERCPU_SECTION; change request from jerpelea and a gd32vw553 CI failure from NMSIS redefining __FENCE; xiaoxiang781216 suggested an #undef), [#22882](https://github.com/apache/nuttx/pull/22882) (Z* extensions), #22731 (virtio-mmio VIRTIO_F_VERSION_1), #22563 (NTFC kernel-build test for rv-virt:citest_knsh64).

## 12. Objections and Upstream Blockers

- Stated objections: none to RISC-V as a target; the port is first-class. Reviewer requests are PR-scoped (jerpelea asked to split #22834 into two logical PRs).
- Technical blockers: SMP TLB shootdown (#20582) needs SBI RFENCE or synchronous IPI fallback including NuttSBI, with deadlock review; hartid/cpuid mapping (#19713) needs a decision on supported mappings.
- Organizational blockers: no maintainer response was visible on #20582 and #19713; the work depends on community volunteers.
- RISE: no involvement found. riseproject.dev/blog (37 posts, 2024-05-15 to 2026-11-23, slugs only) and index/feeds contain 0 occurrences of "nuttx"; the wheel builder does not list it; the riseproject-dev GitHub organization has no NuttX repository; no other link was found. [riseproject.dev/members](https://riseproject.dev/members/) does not list NuttX, Apache, Xiaomi, Espressif, Sony or Samsung. Not verified: RISE project-tracking pages and the full org repository list.
- Acceptance probability for further RISC-V work: high on the evidence of continued merges of RISC-V PRs in the last month (#22821, #22807, #22778, #22555, #21865), though no formal policy states it.

## 13. Readiness Assessment

- **Color:** blue
- **Release provider:** none
- Justification: Upstream GitHub Actions ([build.yml](https://github.com/apache/nuttx/blob/master/.github/workflows/build.yml)) cross-builds the rv-virt *64 configs (risc-v-05/06 testlists) on every pull_request, and cibuild.sh -R runs the rv-virt citest64 NTFC suite under qemu-system-riscv64, so builds and tests both run on riscv64 (QEMU, no native runner). No riscv64 artifact is published: there are no GitHub releases, and [dist.apache.org](https://dist.apache.org/repos/dist/release/nuttx/) carries only source tarballs, so blue rather than green. Not verified: citest64 run history, so test execution is read from configuration only [NEEDS VERIFICATION].
- Pending work that could change the grade: No RISE involvement found (no blog post, repo or runner usage). Open PR #22882 (Zicbom/Zicboz/Zacas/Zihintpause/Zihintntl extensions) and PR #22834 (CONFIG_PERCPU_SECTION, blocked on a change request and a gd32vw553 CI failure). Open riscv64 bugs: #20582 (SMP remote TLB shootdown), #19713 (hartid/cpuid mismatch with CONFIG_ARCH_RV_CPUID_MAP), #16272 (qemu rv64 boot hang, possibly an old QEMU 4.2.1). Confirming that citest64 runs and passes in current CI history would solidify blue (medium confidence). If a native riscv64 CI runner or published riscv64 images were added, the grade would not rise to green unless upstream ships a consumable riscv64 artifact.

## 14. Investment Analysis

RISE has done and funded nothing identifiable for NuttX (Section 12), so no work item below overlaps with RISE work. Effort figures are estimates by the author, not derived from source data [NEEDS VERIFICATION].

### 14.1 Functional Enablement

- Fix #20582: Stage 1 synchronous remote TLB invalidation (SBI RFENCE plus IPI fallback incl. NuttSBI) in riscv_unmap_pages(); the same function serves user pgmap and kernel kmap unmap, which may share the bug.
- Resolve #19713: translate hartid to cpuid in riscv_cpu_boot() callers across seven chips and fix early boot stack indexing, or define supported mappings.
- SMP TODOs: FPU setup on secondary harts (riscv_cpustart.c:114), non-zero boot hart (riscv_macros.S:412).
- Triage #16272 on a current QEMU to determine whether it is stale.

### 14.2 Performance Optimization

No benchmark data exists. First step: build a baseline (context-switch latency, boot time, libc string routines with and without CONFIG_RISCV_STRING_FUNCTION) on riscv64 versus arm64 under identical conditions. Candidate work: RVV or Zbb-based string routines (current ones are scalar word-at-a-time), enabling RVV context support on real hardware boards. Value is unquantified.

### 14.3 CI/CD Infrastructure

Confirm citest64 passes in current run history; extend NTFC runtime tests from citest64 to knsh64 and ksmp64 (PR #22563 adds an NTFC kernel-build test for citest_knsh64); add risc-v-07 to the build matrix (python, esp32p4, gd32vw55x are currently unbuilt); consider a native riscv64 runner for hardware coverage (not present today).

### 14.4 Ecosystem Enablement

No package ecosystem to enable; no distro packaging exists or is expected. Optional: publish prebuilt rv-virt images as release artifacts, which is the only change that could move the readiness grade toward green.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Remote TLB shootdown for riscv_unmap_pages() (#20582) | 3-4 | Upstream contributor / RISE-funded engineer | High |
| Functional | hartid/cpuid mapping fix across chips (#19713) | 2 | Upstream contributor | Medium |
| Functional | SMP FPU setup and non-zero boot hart TODOs | 2 | Upstream contributor | Medium |
| Functional | Re-test #16272 on current QEMU | 0.5 | Internal | Low |
| Performance | Baseline benchmarks riscv64 vs arm64 | 2 | Internal | Medium |
| Performance | RVV/Zbb string routines | 4-6 | Internal | Low |
| CI/CD | Verify citest64 history; add risc-v-07 to matrix | 1 | Internal / upstream | Medium |
| CI/CD | Extend NTFC to knsh64, ksmp64 | 2-3 | Upstream contributor | Medium |
| Ecosystem | Publish riscv64 release artifacts | 2 | Upstream PMC | Low |

## 15. References

- [apache/nuttx repository](https://github.com/apache/nuttx)
- [NuttX homepage](https://nuttx.apache.org/)
- [NuttX community members](https://nuttx.apache.org/community-members)
- [build.yml](https://github.com/apache/nuttx/blob/master/.github/workflows/build.yml)
- [arch.yml](https://github.com/apache/nuttx/blob/master/.github/workflows/arch.yml)
- [Apache dist release directory](https://dist.apache.org/repos/dist/release/nuttx/)
- [GitHub releases page](https://github.com/apache/nuttx/releases)
- [rv-virt board documentation](https://github.com/apache/nuttx/blob/master/Documentation/platforms/risc-v/qemu-rv/boards/rv-virt/index.rst)
- [Issue 20582](https://github.com/apache/nuttx/issues/20582)
- [Issue 19713](https://github.com/apache/nuttx/issues/19713)
- [Issue 16272](https://github.com/apache/nuttx/issues/16272)
- [Issue 20154](https://github.com/apache/nuttx/issues/20154)
- [Issue 21499](https://github.com/apache/nuttx/issues/21499)
- [PR 19774](https://github.com/apache/nuttx/pull/19774)
- [PR 22834](https://github.com/apache/nuttx/pull/22834)
- [PR 22776](https://github.com/apache/nuttx/pull/22776)
- [PR 22882](https://github.com/apache/nuttx/pull/22882)
- [PR 21865](https://github.com/apache/nuttx/pull/21865)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog](https://riseproject.dev/blog/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [PyPI nuttx lookup](https://pypi.org/pypi/nuttx/json)
