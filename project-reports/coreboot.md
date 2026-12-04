---
title: coreboot
parent: Project Reports
color: yellow
dependencies:
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: GNU binutils
    relation: build-dependency
    criticality: critical
  - name: GMP
    relation: build-dependency
    criticality: critical
  - name: GNU MPFR
    relation: build-dependency
    criticality: critical
  - name: GNU MPC
    relation: build-dependency
    criticality: critical
  - name: GNU make
    relation: build-dependency
    criticality: critical
  - name: OpenSBI
    relation: runtime-dependency
    criticality: critical
  - name: ACPICA
    relation: build-dependency
    criticality: optional
  - name: LLVM
    relation: build-dependency
    criticality: optional
  - name: EDK2
    relation: runtime-dependency
    criticality: optional
  - name: QEMU
    relation: test-dependency
    criticality: optional
  - name: LinuxBoot
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="coreboot" %}

# coreboot

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** yellow<br/>
**Scope:** RISC-V (riscv64/linux) support status for coreboot<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

coreboot is open-source platform firmware (boot firmware that initializes hardware and hands off to a payload such as a Linux kernel, EDK2, U-Boot or LinuxBoot). Source: [review.coreboot.org/coreboot.git](https://review.coreboot.org/coreboot.git); homepage: [coreboot.org](https://www.coreboot.org/). Development happens on Gerrit at review.coreboot.org. The GitHub organization holds read-only mirrors and does not accept pull requests, so there is no GitHub issue tracker or PR history to mine.

Build system: Kconfig plus GNU make. There is no cmake or configure step for coreboot itself. cmake appears only as a bundled build dependency for building the coreboot clang toolchain (CMAKE_VERSION=4.3.4 in util/crossgcc/buildgcc).

Governance: coreboot is a member project of the Software Freedom Conservancy, joined in 2017 ([coreboot.org](https://www.coreboot.org/), [leadership](https://coreboot.org/leadership.html)). The sponsorship agreement requires a leadership board of at least 3 people, none of whom may work for the same company. Current board per the leadership page: Werner Zeh (Siemens, since 2017), Matt DeVillier (AMD, since 2024), Julius Werner (Google, since 2026). Former members: Stefan Reinauer, Marc Jones, David Hendricks, Martin Roth. Stefan Reinauer, formerly BDFL, still owns the trademark and coreboot.org domain. Donations are accepted via PayPal, check or wire; no corporate sponsors are named on coreboot.org. Data not available: license text [NEEDS VERIFICATION].

RISC-V maintainership: the MAINTAINERS file ([raw copy](https://raw.githubusercontent.com/coreboot/coreboot/main/MAINTAINERS)) has a "RISC-V ARCHITECTURE" section with status Maintained. Maintainer (M): Maximilian Brune (9elements, from the email domain). Reviewer (R): Philipp Hug (company not given). Covered paths: src/arch/riscv/, src/soc/sifive/, src/soc/ucb/, src/mainboard/emulation/*-riscv/, src/mainboard/sifive/, util/riscv/.

Community stance on new ports: no formal policy page was found. The evidence is that RISC-V maintainership was handed on (Jonathan Neuschaefer stepped down in 2019, [CB:33619](https://review.coreboot.org/c/coreboot/+/33619); Brune added in [CB:83697](https://review.coreboot.org/c/coreboot/+/83697)). Data not available: no explicit statement on acceptance of new ports was found.

RISE: no evidence that coreboot is a RISE member or listed project (see section 13).

## 2. Port History and Upstreaming Timeline

The port is fully upstream: src/arch/riscv, src/soc/ucb, and four in-tree boards live in the main branch. Gerrit is the only upstream development venue.

| Date | Event | Source |
|---|---|---|
| 2014-10-07 | Earliest RISC-V commit identified: "xcompile: detect and use RISCV binaries" (Ronald G. Minnich). This is toolchain detection, not the arch port itself; the commit that added src/arch/riscv was not located [NEEDS VERIFICATION] | [GitHub commit](https://github.com/coreboot/coreboot/commit/b9a0809faeeef67e46cda17cf8f7a839c6fe614c) |
| 2016-04 | xcompile riscv64 toolchain name and crossgcc update | [CB:14257](https://review.coreboot.org/c/coreboot/+/14257), [CB:14227](https://review.coreboot.org/c/coreboot/+/14227) |
| 2016 | GSoC RISC-V port (Spike) | [coreboot blog](https://blogs.coreboot.org/blog/tag/risc-v/) |
| 2018-10-06 | "UCB" removed from RISC-V board names | [CB:28951](https://review.coreboot.org/c/coreboot/+/28951) |
| 2019-02-06 | Initial 32-bit board support (Philipp Hug) | [CB:31253](https://review.coreboot.org/c/coreboot/+/31253) |
| 2019 | Early libpayload RISC-V (31356) and OpenSBI payload (32393) attempts abandoned; Neuschaefer steps down | [CB:31356](https://review.coreboot.org/c/coreboot/+/31356), [CB:32393](https://review.coreboot.org/c/coreboot/+/32393), [CB:33619](https://review.coreboot.org/c/coreboot/+/33619) |
| 2022-10-25 | RISC-V romstage start from assembly, SMP exception handler | [CB:68839](https://review.coreboot.org/c/coreboot/+/68839), [CB:68840](https://review.coreboot.org/c/coreboot/+/68840), [CB:68841](https://review.coreboot.org/c/coreboot/+/68841) |
| 2024-03 | PMP support, SMP refactor, 512 harts on qemu-riscv | [CB:81153](https://review.coreboot.org/c/coreboot/+/81153), [CB:81082](https://review.coreboot.org/c/coreboot/+/81082), [CB:81083](https://review.coreboot.org/c/coreboot/+/81083) |
| 2024-06-30 | OpenSBI can be added as an external blob | [CB:83284](https://review.coreboot.org/c/coreboot/+/83284) |
| 2024-07-30 | Maximilian Brune added as RISC-V maintainer (merged 2024-08-09); says he ported the HiFive Unmatched | [CB:83697](https://review.coreboot.org/c/coreboot/+/83697) |
| 2025-01-28 | riscv64-elf added to crossgcc targets | [CB:86171](https://review.coreboot.org/c/coreboot/+/86171) |
| 2025-07-01 | libpayload RV64 (ByteDance) merged, later re-landed | [CB:88187](https://review.coreboot.org/c/coreboot/+/88187) |
| 2025-10-19 | ACPI support for RISC-V; ACPI enabled by default on qemu-riscv | [CB:89558](https://review.coreboot.org/c/coreboot/+/89558), [CB:89562](https://review.coreboot.org/c/coreboot/+/89562) |
| 2025-12-29 | cbfstool RISC-V relocation fix (ISCAS) | [CB:90600](https://review.coreboot.org/c/coreboot/+/90600) |
| 2026-01-07 | libpayload RV64 re-land merged after 28 patch sets, marked EXPERIMENTAL | [CB:89646](https://review.coreboot.org/c/coreboot/+/89646) |
| 2026-03-27 | PCI root bus init on qemu-riscv; boots a Fedora disk image via NVMe with the CrabEFI payload | [CB:91881](https://review.coreboot.org/c/coreboot/+/91881) |
| 2026-10-18 to 2026-10-22 | Full RAM above 4 GiB on rv64, OpenSBI v1.8.1, spinlocks | [CB:96134](https://review.coreboot.org/c/coreboot/+/96134), [CB:96135](https://review.coreboot.org/c/coreboot/+/96135), [CB:96146](https://review.coreboot.org/c/coreboot/+/96146) |

Release mapping (inferred by comparing merge dates against tags 25.12 = 2025-12-18, 26.03 = 2026-03-19, 26.06 = 2026-06-18, 26.09 = 2026-09-24): CB:91881 first shipped in 26.06; CB:90815 and CB:90600 in 26.03; CB:96134, CB:96135 and CB:96146 are not yet in a tagged release (next is 26.12, untagged). [coreboot.org/releases](https://coreboot.org/releases/) lists 26.09 as the latest tarball.

Key contributors and organizations: Maximilian Brune (9elements, maintainer); Ziang Wang and Dong Wei (ByteDance); Xiang W (ISCAS); Arthur Heymans; Oriol Catalan (OpenChip); Philipp Hug; Ronald Minnich (original 2014-2019 work). Matt DeVillier, Angel Pons, Felix Singer and Julius Werner review. Organization attribution is from Gerrit change metadata and email domains.

## 3. Upstream Support Tier

Formal tier policy: none found. The MAINTAINERS file uses status labels (Maintained, Odd Fixes, Orphan); RISC-V is "Maintained". The maintainer states in review of [CB:89646](https://review.coreboot.org/c/coreboot/+/89646) (2025-12-30): "I don't want people to think that the support for riscv is stable and fully tested. Its likely there are going to be breaking changes in the future." libpayload RV64 therefore depends on CONFIG_EXPERIMENTAL.

Evidence on CI, release gating and binaries:
- coreboot has no in-repo CI configuration (no .github, .gitlab-ci.yml or Jenkinsfile). CI is the Jenkins instance at [qa.coreboot.org](https://qa.coreboot.org/); job definitions are not readable without authentication.
- [CB:96146](https://review.coreboot.org/c/coreboot/+/96146) records a passing CI main build (45000) and states that all in-tree RISC-V boards were built locally (qemu rv32, spike, HiFive Unleashed, Unmatched), "Not tested on real hardware".
- coreboot does not ship board firmware binaries. The only riscv64 distro artifact is coreboot-utils (host utilities).

| Aspect | amd64 (x86) | arm64 | riscv64 |
|---|---|---|---|
| Arch directory | src/arch/x86 | src/arch/arm64 | src/arch/riscv (about 2,065 lines C/asm) |
| In-tree real-silicon boards | Many | Many (e.g. google/cherry, per Jenkins x86/ARM abuild lines) | SiFive FU540/FU740 boards in tree; no real-hardware test recorded |
| Emulation boards | qemu-q35 | Not verified | qemu-riscv, spike-riscv |
| Build in Jenkins | Explicit abuild targets in `what-jenkins-does` | Explicit target (GOOGLE_CHERRY) | Generic all-board builds only, inferred |
| Boot test in CI | Unconfirmed | Unconfirmed | Not found |
| Maintenance status | Maintained | Not verified | Maintained (single maintainer, 9elements) |

## 4. Technical Architecture and RISC-V-Specific Subsystems

Runtime design ([doc.coreboot.org](https://doc.coreboot.org/arch/riscv/index.html)): all coreboot stages run in M-mode. Ramstage payloads start in S-mode with trap delegation done; payloads started from romstage run in M-mode. Handoff registers: A0 = hart ID, A1 = FDT pointer, A2 = cbmem_top for ramstage, or the payload address for OpenSBI. OpenSBI is loaded after the payload and always runs in M-mode.

Not applicable to this project: JIT, GC barriers. No JIT backends exist. No SIMD or vector dispatch for riscv64 exists (no RVV or Zbb references in lz4_wrapper.c). Default Kconfig ISA is rv64imafd/lp64d/medany with no V, Zbb or Zicbo.

| Component | amd64 | arm64 | riscv64 status and quality |
|---|---|---|---|
| Boot/trap/stage entry asm (bootblock.S, romstage.S, ramstage.S, trap_util.S) | Present | Present | Present, functional hand-written assembly; trap_util.S has two TODOs (MPP check, stack protection from S-mode firmware) |
| FP context save/restore (fp_asm.S, 349 lines) | n/a here | n/a here | Present, functional |
| PMP (pmp.c, 447 lines) | n/a | n/a | Present, functional |
| SMP, atomics, spinlock | Present | Present | Partial: spinlock built on atomic_swap, needs A extension; merged in CB:96146 (not yet in a release) |
| Timer (arch_timer.c, CLINT) | Present | Present | Present; misc.c init_timer is empty |
| Cache maintenance | Present | Present | Missing: dcache_* helpers are empty stubs ("TODO: implement these API stubs once caching is available on RISC-V"); only tlb_invalidate_all (sfence.vma) is real |
| memcpy/memset/memcmp | Not verified | Not verified | Scalar C generic; no RISC-V variant in src/lib or libpayload |
| lz4 decompression | Not verified | Not verified | `__riscv` branch copies 8 bytes one at a time (alignment trap avoidance) |
| Crypto/hash acceleration (Zbb, Zk), vector | Not verified | Not verified | Missing |
| Virtual memory in coreboot stages | Present | Present | Missing (M-mode only; trap delegation and mstatus init only); libpayload virtual.c has virtual_offset = 0 |
| Payload handoff and OpenSBI integration (opensbi.c, sbi.c, payload.c, fit_payload.c) | n/a | n/a | Present, functional; fit_payload.c has a TODO about ROM FDT fallback |
| ACPI | Present | Not verified | Present on qemu-riscv ([CB:89558](https://review.coreboot.org/c/coreboot/+/89558)) |
| libpayload | Present | Present | Partial: rv64 port, 393 lines, experimental, no cache or MMU support |

SoC and boards: src/soc/ucb/riscv (generic Berkeley-style SoC; Kconfig, Makefile.mk, chip.c, cbmem.c), src/soc/sifive/fu540 and fu740 (Kconfig only), boards qemu-riscv (rv32 and rv64, up to 512 harts, ACPI, fw_cfg, PCI), spike-riscv, sifive/hifive-unleashed (FU540-C000), sifive/hifive-unmatched (FU740-C000). Other: payloads/external/LinuxBoot/riscv (defconfig-32, defconfig-64, FIT its), util/riscv (starfive-jh7110-spl-tool host utility, sifive-gpt.py, make-spike-elf.sh). Vendored EDK2 trees contain RiscV64 headers (third-party code).

Discrepancy: one source states the HiFive Unleashed port is out of tree ([hardenedlinux fork](https://github.com/hardenedlinux/coreboot-HiFiveUnleashed)), while the tree contains src/mainboard/sifive/hifive-unleashed and a config config.sifive_hifive-unleashed.opensbi, and Brune says he ported the Unmatched ([CB:83697](https://review.coreboot.org/c/coreboot/+/83697)). The in-tree files are the stronger evidence; whether they boot on silicon is unconfirmed.

## 5. Build System, Cross-Compilation, and Toolchain

Commands (from Documentation/tutorial/part1.md, Documentation/mainboard/emulation/qemu-riscv.md and util/crossgcc/Makefile.mk):

1. Host packages (Debian): `sudo apt-get install -y bison build-essential curl flex git gnat libncurses-dev libssl-dev zlib1g-dev pkgconf python-is-python3`
2. `git clone https://review.coreboot.org/coreboot && cd coreboot`
3. Toolchain: `make crossgcc-riscv CPUS=$(nproc)` (runs `make -C util/crossgcc build-riscv build_iasl`, target triple riscv64-elf). For the clang route used by the QEMU defconfig: `make clang CPUS=$(nproc)`.
4. Configure: `make defconfig KBUILD_DEFCONFIG=configs/config.emulation_qemu_riscv_rv64`. The defconfig contains CONFIG_VENDOR_EMULATION=y, CONFIG_BOARD_EMULATION_QEMU_RISCV_RV64=y, CONFIG_COMPILER_LLVM_CLANG=y, CONFIG_RISCV_OPENSBI=y. Not verified: the defconfig command was not run.
5. Build: `make -j$(nproc)`; output build/coreboot.rom.
6. Run on QEMU: `qemu-system-riscv64 -M virt -m 1G -nographic -bios build/coreboot.rom -drive if=pflash,file=./build/coreboot.rom,format=raw`
7. Spike: `util/riscv/make-spike-elf.sh build/coreboot.rom build/coreboot.elf`, then `spike -m1024 build/coreboot.elf`; requires riscv-fesvr, riscv-isa-sim and two patches from riscv/riscv-isa-sim PR 53 for a serial console.

Toolchain versions (pinned in util/crossgcc/buildgcc, no stated minimum): GCC 15.2.0, binutils 2.46.1, GMP 6.3.0, MPFR 4.2.2, MPC 1.4.1, Clang/LLVM 22.1.8 (built with LLVM_TARGETS_TO_BUILD "AArch64;ARM;PowerPC;RISCV;X86"), CMake 4.3.4 (needed to build Clang), IASL 20251212, NASM 3.02, RISCV_ISA_SPEC 20191213 (passed as --with-isa-spec to GCC and binutils for riscv-elf). Reason for pinning: without CONFIG_ANY_TOOLCHAIN, the build rejects any compiler whose `-v` output lacks "coreboot toolchain"; `make test-toolchain` checks versions. Using a system toolchain via CONFIG_ANY_TOOLCHAIN is possible but the docs say results are not reproducible and it is not recommended. Host compiler for host tools: Ubuntu 24.04 GCC 13 is the oldest supported.

Why medany: buildgcc sets CFLAGS_FOR_TARGET_EXTRA="-mcmodel=medany" because "all mainboards are compiled with medany code model". qemu-riscv Kconfig sets RISCV_ARCH="rv64imafd", RISCV_ABI="lp64d", RISCV_CODEMODEL="medany".

OpenSBI build constraint: [CB:96135](https://review.coreboot.org/c/coreboot/+/96135) states the toolchain must support building a PIE binary for OpenSBI, "Our clang toolchain can, but our GCC toolchain apparently not", so building OpenSBI from source (OPENSBI_SOURCE) now depends on COMPILER_LLVM_CLANG. The alternative is OPENSBI_BLOB with a prebuilt opensbi.elf, which is discouraged.

Known build issue: [CB:95226](https://review.coreboot.org/c/coreboot/+/95226) reports that Clang LTO on RISC-V leaves orphaned .got sections that inflate the bootblock to about 4.8M and overflow its 128K region. Open, Verified-1.

Docker: util/docker/coreboot-sdk/Dockerfile (debian:stable) builds the toolchain via CROSSGCC_PARAM; pass `build-riscv` for the RISC-V toolchain, or a value starting with "all" to also build clang first. It installs qemu-system-misc (provides qemu-system-riscv64).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Bootblock, romstage, ramstage | Yes | Yes | Yes (M-mode) |
| Verified boot (verstage) | Yes | Yes | qemu-riscv Kconfig selects ARCH_VERSTAGE_RISCV, but "enable vboot" ([CB:85677](https://review.coreboot.org/c/coreboot/+/85677)) and "verstage build support" ([CB:93581](https://review.coreboot.org/c/coreboot/+/93581)) are open; mismatch not resolved |
| ACPI | Yes | Not verified | qemu-riscv only |
| SMP | Yes | Yes | Yes, spinlocks newly merged; open CB:90064 on memory barriers |
| PCI | Yes | Yes | qemu-riscv root bus init merged (CB:91881); PCI support change CB:80378 still open |
| Payloads | Many | Many | libpayload RV64 (experimental), OpenSBI, leanefi ([CB:88344](https://review.coreboot.org/c/coreboot/+/88344)), LinuxBoot defconfigs, U-Boot attempt CB:77486 open, UefiPayloadPkg FIT (CB:91021) open |
| Real-silicon boards | Many | Many | SiFive FU540/FU740 in tree, "Not tested on real hardware" per CB:96146 |
| Cache/DMA coherence | Yes | Yes | Not implemented (stubs; memlayout.h has TODO "Need to add DMA_COHERENT region") |

Functional gaps: no cache maintenance, no MMU in coreboot stages, no real-hardware test evidence, supported-chip docs not merged ([CB:87549](https://review.coreboot.org/c/coreboot/+/87549)). Performance gaps: data not available: no benchmark data [NEEDS VERIFICATION]; the absence of vector, Zbb and crypto acceleration is by code inspection only. Security hardening gaps: PMP is implemented; other hardening is not verified. NaN and floating-point semantics: not applicable beyond FP context save/restore in fp_asm.S. Data not available: no quantitative boot-time numbers for coreboot on RISC-V were located.

## 7. CI/CD Infrastructure

Does riscv64 CI exist? No riscv64-specific CI job was found. Searched: repository root (no .github, .gitlab-ci.yml, Jenkinsfile, .cirrus.yml, .travis, .circleci), util/docker, util/abuild, util/crossgcc/Makefile.mk, Documentation/infrastructure/builders.md, the [qa.coreboot.org](https://qa.coreboot.org/) job list (45 jobs, none mention riscv), and the [coreboot-gerrit](https://qa.coreboot.org/job/coreboot-gerrit/) job page. Not verified: Jenkins job configs require authentication.

What exists: Jenkins builds every patch ("This tests the build for each commit of each coreboot patch in gerit"). `make what-jenkins-does` (util/testing/Makefile.mk) runs lint, `test-abuild`, tools tests and x86-hosted unit tests. The explicit abuild lines name x86, AMD, Intel, MediaTek targets (EMULATION_QEMU_X86_Q35, GOOGLE_SKYRIM, GOOGLE_REX0, GOOGLE_CHERRY) and then full-tree runs (gcc-chromeos, gcc, clang-chromeos, clang). abuild skips a board when compilers are missing, so RISC-V boards build only on builders whose SDK image includes the riscv toolchain; which builders do is unconfirmed. Discrepancy: one source infers that all-board builds include the RISC-V boards; another could not confirm it from the files. The stronger evidence is that [CB:96146](https://review.coreboot.org/c/coreboot/+/96146) reports a passing CI build, but no source shows a riscv-specific Jenkins stage [NEEDS VERIFICATION].

Boot tests: jobs coreboot-boot-test and firmwareci-test exist but their contents are not verified; whether they boot a riscv/QEMU target is unconfirmed. `util/qemu/Makefile.mk` has manual run targets for qemu-system-riscv64, not CI.

RISE runners: none found. coreboot develops on Gerrit, not GitHub, so GitHub runners do not apply. No riscv64 hardware runners were identified.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Per-patch build in Jenkins | Yes (explicit targets) | Yes (explicit GOOGLE_CHERRY) | Generic all-board build, inferred |
| Dedicated arch job | Not found by name | Not found by name | None |
| Boot/test execution | Unit tests host-side (x86); boot tests unconfirmed | Unconfirmed | Not found |
| Hardware | Jenkins builders | Jenkins builders | None identified |

## 8. Distribution and Release Status

- PyPI: no `coreboot` project (404 on [pypi.org/pypi/coreboot/json](https://pypi.org/pypi/coreboot/json)); no riscv64 wheels. The [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/) does not list coreboot.
- Ubuntu 26.04 (resolute): source `coreboot` 25.09+dfsg-1ubuntu1 (universe). The only riscv64 binary is `coreboot-utils` 25.09+dfsg-1ubuntu1, host utilities such as cbfstool and cbmem; riscv64 build status "Successfully built" per Launchpad. coreboot-utils-doc is arch all; grub-coreboot packages are amd64 only. No binary package named `coreboot` exists for riscv64. Calling this "coreboot available on riscv64" would overstate it.
- Debian: 25.09+dfsg-1 in forky and sid, 24.12+dfsg-2 in trixie, 4.15~dfsg-3 in bookworm ([sources.debian.org](https://sources.debian.org/api/src/coreboot/)).
- Arch Linux RISC-V: not determined.
- Upstream releases: tarballs at [coreboot.org/releases](https://coreboot.org/releases/); latest 26.09. Data not available: tarball release dates [NEEDS VERIFICATION]. Tag dates are from Gerrit.
- No official riscv64 firmware binaries are published.

What a user must do to get a working binary: build from source as in section 5 (build the riscv64-elf toolchain or clang, configure a board, make), then run on QEMU virt or Spike. For real hardware, the in-tree SiFive boards are untested on silicon.

## 9. Dependencies

Ubuntu 26.04 riscv64 availability below comes from Launchpad package data. Build/test/release status per dependency was not assessed beyond package availability. Project reports exist for gcc, gnu-binutils, cmake, ninja, meson, python, llvm, opensbi, qemu, u-boot, openssl, zlib; Not verified: their contents.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| GCC | Host compiler and base of the coreboot cross toolchain (build-dependency, critical) | Not assessed | Not assessed | Ubuntu 26.04 riscv64: gcc 4:15.2.0-5ubuntu1 (main); coreboot pins 15.2.0 | See project-reports/gcc.md |
| GNU binutils | Assembler and linker (build-dependency, critical) | Not assessed | Not assessed | Ubuntu 26.04 riscv64: 2.46-3ubuntu2.1 (main); coreboot pins 2.46.1 | See project-reports/gnu-binutils.md |
| GMP | GCC build dependency (build-dependency, critical) | Not assessed | Not assessed | Ubuntu 26.04 riscv64: libgmp-dev 2:6.3.0+dfsg-5ubuntu2 (main); coreboot pins 6.3.0 | Report not checked |
| GNU MPFR | GCC build dependency (build-dependency, critical) | Not assessed | Not assessed | Ubuntu 26.04 riscv64: libmpfr-dev 4.2.2-3 (main); coreboot pins 4.2.2 | Report not checked |
| GNU MPC | GCC build dependency (build-dependency, critical) | Not assessed | Not assessed | Ubuntu 26.04 riscv64: libmpc-dev 1.3.1-3 (main); coreboot pins 1.4.1 | Report not checked |
| GNU make | Build system (build-dependency, critical) | Not assessed | Not assessed | Ubuntu 26.04 riscv64: make 4.4.1-3 (main) | Report not checked |
| OpenSBI | SBI runtime for RISC-V (runtime-dependency, critical) | Built from source with clang only (CB:96135) or external blob | Not assessed | Ubuntu 26.04 riscv64: 1.8.1-1 (main); coreboot submodule at v1.8.1 | See project-reports/opensbi.md |
| ACPICA | iasl ACPI compiler (build-dependency, optional) | Not assessed | Not assessed | Ubuntu 26.04 riscv64: acpica-tools 20251212-1 (universe), matching coreboot IASL 20251212 | Report not checked |
| LLVM | Clang toolchain; required for the QEMU RISC-V defconfig and OpenSBI-from-source (build-dependency, optional) | Not assessed | Not assessed | Ubuntu 26.04 riscv64: 1:21.1.6-71 (universe); coreboot builds 22.1.8 itself (version skew, not a block) | See project-reports/llvm.md |
| EDK2 | UEFI payload (runtime-dependency, optional) | Not assessed; vendored RiscV64 headers exist in tree, UefiPayloadPkg FIT support open (CB:91021) | Not assessed | Not assessed | Report not checked |
| QEMU | Runs qemu-riscv board (test-dependency, optional) | Not assessed | Not assessed | Ubuntu 26.04 riscv64: qemu-system-misc 1:10.2.1+ds-1ubuntu3 (main) | See project-reports/qemu.md |
| LinuxBoot | Payload (runtime-dependency, optional) | Not assessed | Not assessed | In-tree riscv defconfigs; FIT generation change CB:95858 open | Not assessed |

Additional host dependencies (all available in Ubuntu 26.04 riscv64 unless noted): bison 3.8.2, flex 2.6.4, cmake 4.2.3, ninja-build 1.13.2, meson 1.10.1, python3 3.14.3, golang 1.26, git 2.53.0, gawk, bc, pkgconf, ccache, dh-autoreconf, device-tree-compiler 1.7.2, nasm 3.01 (x86 only), flashrom 1.6.0, u-boot-qemu 2025.10, openssl 3.5.5, libncurses, zlib, libyaml, libelf, libpci, libusb, libftdi1, libjaylink, libgpiod.

Weak points: gnat (Ada, needed for some native graphics init and the Ada cross compiler build) is only at 14.1 in universe, behind GCC 15; Ada-dependent configurations on riscv64 hosts are untested. `g++` is a virtual name and `libcrypto++-dev` was not found under that name (alternate names not tried); neither blocks the RISC-V build. coreboot builds its own riscv64-elf cross toolchain from source, so it does not depend on Ubuntu cross packages. Alternative packaged cross compilers exist (gcc-riscv64-unknown-elf 14.2.0+19, binutils-riscv64-unknown-elf 2.45.50.20251209), but using them requires CONFIG_ANY_TOOLCHAIN.

Dependency recursion: the cross toolchain recurses to GMP, MPFR, MPC (for GCC) and CMake plus LLVM (for clang). OpenSBI needs a PIE-capable toolchain. None of these have RISC-V-specific SIMD or crypto concerns for coreboot.

## 11. Known Bugs and Active Issues

There is no GitHub issue tracker; Gerrit changes are the closest evidence. Not verified: coreboot-specific RISC-V tickets in any bug tracker. Statuses are from the Gerrit API as of 2026-12-04; summaries are mostly inferred from subjects and commit messages, not diffs.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [95226](https://review.coreboot.org/c/coreboot/+/95226) | Place RISC-V Clang LTO GOT sections in the data region | Open, Verified-1 | High for clang LTO builds | Bootblock inflates to ~4.8M, overflows 128K; reviewer Julius Werner questions approach |
| [93581](https://review.coreboot.org/c/coreboot/+/93581) | Add verstage build support | Open, no reviews | Medium | OpenChip; needed for verified boot |
| [90601](https://review.coreboot.org/c/coreboot/+/90601) | rmodtool: Add support for RISC-V | Open, Verified-1 | Medium | Follow-up to merged CB:90600 |
| [91021](https://review.coreboot.org/c/coreboot/+/91021) | Fit add UefiPayloadPkg support | Open, stalled since 2026-01-31 | Medium | No human review |
| [90064](https://review.coreboot.org/c/coreboot/+/90064) | smp.c: Improve memory barrier usage | Open | Possible SMP correctness item | From title only |
| [87300](https://review.coreboot.org/c/coreboot/+/87300) | smp.c: Add comments and print messages | Open | Low | |
| [95199](https://review.coreboot.org/c/coreboot/+/95199), [95231](https://review.coreboot.org/c/coreboot/+/95231) | Derive runtime region and preram console sizes from bounds | Open | Low | |
| [95858](https://review.coreboot.org/c/coreboot/+/95858) | LinuxBoot: Generate the FIT image source | Open | Low | Content not verified |
| [87549](https://review.coreboot.org/c/coreboot/+/87549) | Docs: supported RISC-V chips | Open | Low | 4 patch sets, no review votes |
| [92950](https://review.coreboot.org/c/coreboot/+/92950) | Get rid of unmaintained OpenSBI | Open | n/a | Likely stale after CB:96135 |
| [92957](https://review.coreboot.org/c/coreboot/+/92957) | Update OpenSBI to v1.3.1 | Open, stale | n/a | Superseded by CB:96135 |
| [80378](https://review.coreboot.org/c/coreboot/+/80378) | qemu-riscv: Add PCI support | Open since 2024 | Low | Brune notes CB:80379 "doesn't seem to be looked at anymore" |
| [82976](https://review.coreboot.org/c/coreboot/+/82976) | Fix stack alignment to 16 bytes | Open since 2024 | Possible correctness item | From title only |
| [81308](https://review.coreboot.org/c/coreboot/+/81308) | Minimal changes to get SiFive Unmatched with non-SMP | Open (WIP) | Medium | Real-hardware path stalled |
| [85677](https://review.coreboot.org/c/coreboot/+/85677) | qemu-riscv: enable vboot | Open | Medium | |

Other long-open 2023-2024 changes (not read): 83098, 83754, 81632, 81596, 81367, 81365, 81306, 81282, 81074 (FPU/vector/timer enablement WIP), 80380, 80379, 80371, 80138, 77486, 76573, 75801, 74799, 74830.

Correctness fixes already merged (evidence of past bugs): SMP race fix ([CB:87299](https://review.coreboot.org/c/coreboot/+/87299), merged; GitHub mirror lists a fix commit def7aa7094 dated 2025-11-16), cbfstool RISC-V relocation fix ([CB:90600](https://review.coreboot.org/c/coreboot/+/90600)), interleaved multi-hart output fixed by spinlocks ([CB:96146](https://review.coreboot.org/c/coreboot/+/96146)), qemu RAM clamped to 4 GiB ([CB:96134](https://review.coreboot.org/c/coreboot/+/96134)), DRAM probing fix 2019-2024 ([CB:36486](https://review.coreboot.org/c/coreboot/+/36486)).

Abandoned: 95715-95718 (FDT bounds), 92746, 92396, 89557.

## 12. Objections and Upstream Blockers

Stated objections (from review of [CB:88215](https://review.coreboot.org/c/coreboot/+/88215)): Brune said he would be "reluctant to accept" passing a coreboot table pointer via a modified OpenSBI fw_dynamic_info on main because compatibility with OpenSBI could not be guaranteed; the change landed on the dev_bd branch flow. The author (ByteDance) uses an OpenSBI fork and plans to try upstreaming it to OpenSBI. In [CB:89646](https://review.coreboot.org/c/coreboot/+/89646), Brune required experimental gating and raised concerns about heuristic handoff detection (arg0 > page size) failing with 4096+ harts or non-zero-based hart IDs.

Technical blockers:
- OpenSBI-from-source requires clang because the GCC cross toolchain cannot produce PIE ([CB:96135](https://review.coreboot.org/c/coreboot/+/96135)).
- No cache maintenance or MMU support.
- Clang LTO GOT section issue ([CB:95226](https://review.coreboot.org/c/coreboot/+/95226)).
- Payload handoff is FDT-based; the maintainer hopes to move to an FDT handoff instead of coreboot tables long term. Return from a payload is impossible once OpenSBI switches to S-mode (instruction access fault).

Organizational blockers: single maintainer (Brune, 9elements) reviewing nearly every RISC-V change; many 2024 changes stalled without review; no RISC-V CI owner; contributions come from a small set of organizations (ByteDance, ISCAS, OpenChip, 9elements). Data not available: no explicit acceptance-probability statement exists. Because the port is already upstream and merges continue (spinlocks, OpenSBI 1.8.1, RAM above 4 GiB in October 2026), acceptance of further RISC-V changes appears likely when they get review, but this is an inference.

## 13. Readiness Assessment

- **Color:** yellow (build-only-ci)
- **Release provider:** none

Justification: coreboot has a mainline RISC-V port ([Documentation/arch/riscv](https://doc.coreboot.org/arch/riscv/index.html)) and its Jenkins CI ([qa.coreboot.org coreboot-gerrit](https://qa.coreboot.org/job/coreboot-gerrit/)) builds every in-tree board, including qemu-riscv, spike-riscv and the SiFive boards. A Gerrit change reports a passing CI build for it ([CB:96146](https://review.coreboot.org/c/coreboot/+/96146)). There is no riscv64-specific job, no test execution on riscv64 was found (boot-test coverage unconfirmed), and no riscv64 artifact is published; the only riscv64 distro package is the host utilities package coreboot-utils on Ubuntu 26.04. Maintainer Brune says RISC-V support is not stable (see [CB:89646](https://review.coreboot.org/c/coreboot/+/89646)), but it is not known broken, so the grade is yellow, not red. Confidence is medium: the Jenkins job configs are not verified.

Pending work that could change the grade:
- Open Gerrit changes: 93581 (RISC-V verstage build support, OpenChip), 90601 (rmodtool RISC-V), 91021 (FIT UefiPayloadPkg), 95226 (RISC-V Clang LTO GOT fix, Verified-1), 87549 (docs: supported RISC-V chips), 92950 (remove OpenSBI source build, likely stale).
- Maintainer Maximilian Brune (9elements) is active; recent merges include spinlocks, OpenSBI 1.8.1 and RAM above 4 GiB.
- RISE involvement is limited to firmware-wg issues proposing coreboot for SiFive Unmatched ([#15](https://github.com/riseproject-dev/firmware-wg/issues/15)), StarFive VisionFive2 ([#36](https://github.com/riseproject-dev/firmware-wg/issues/36)) and coreboot plus LinuxBoot ([#33](https://github.com/riseproject-dev/firmware-wg/issues/33)); their state is unverified and no RISE funding, runners or blog posts were found.
- Riscv64 boot or test CI on qemu-riscv would raise it to blue.

## 14. Investment Analysis

RISE check before sizing: RISE has not funded or implemented coreboot work that was found. The RISE blog (including [site search](https://riseproject.dev/?s=coreboot)), the riseproject-dev GitHub org (no coreboot repository), the wheel builder and the members list show no coreboot project; only the three firmware-wg issues above exist. Not verified: the issue bodies and the RISE Firmware WG page [NEEDS VERIFICATION]. Effort figures below are estimates, not sourced.

### 14.1 Functional Enablement

- Real-hardware validation of the in-tree SiFive HiFive Unleashed and Unmatched boards, and resolution of the open Unmatched change CB:81308. Data not available: no source shows any board booting on silicon upstream.
- Land verstage and vboot support (CB:93581, CB:85677) so verified boot works on RISC-V.
- Implement cache maintenance (Zicbom) and DMA-coherent memory regions.
- Merge supported-chips documentation (CB:87549) and fix the LTO GOT issue (CB:95226).
- Add a board for a commercial RISC-V SoC (a vendor-driven item, since no real-silicon commercial board exists upstream).

### 14.2 Performance Optimization

No benchmark data exists, so there is no measured gap to size. Candidates by inspection: Zbb or vector paths for memcpy and lz4, crypto extensions for verified boot hashing. Priority is low until boot-time measurements exist.

### 14.3 CI/CD Infrastructure

- Confirm which Jenkins builders have the riscv toolchain and add an explicit riscv abuild target.
- Add a qemu-system-riscv64 boot test (the board runs under QEMU virt and a Fedora boot via CrabEFI was shown in CB:91881). This would raise the grade to blue.
- Provide riscv64 hardware or RISE board-farm access for real-silicon tests (the RISE Board Farm with OSU OSL was announced in a [community webinar post](https://riseproject.dev/2026/11/18/join-our-community-webinar-on-thursday-december-10/)).

### 14.4 Ecosystem Enablement

coreboot has no dependent package ecosystem. Work here is limited to payload enablement: U-Boot (CB:77486), EDK2 UefiPayloadPkg (CB:91021), LinuxBoot FIT (CB:95858) on RISC-V, and upstreaming the fw_dynamic_info cbtable extension to OpenSBI.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| CI/CD | qemu-riscv64 boot test in Jenkins and explicit riscv abuild target | 3-5 | coreboot infra plus RISC-V contributor | High |
| Functional | Verstage and vboot on RISC-V (CB:93581, CB:85677) | 3-4 | OpenChip or 9elements, reviewers | High |
| Functional | Real-hardware validation and bring-up of SiFive boards | 6-10 | Chip company or maintainer | High |
| Functional | Cache maintenance and DMA-coherent regions | 3-5 | RISC-V contributor | Medium |
| Functional | Fix Clang LTO GOT overflow (CB:95226) | 1-2 | Arthur Heymans, reviewers | Medium |
| Functional | Payloads: U-Boot, UefiPayloadPkg, LinuxBoot FIT on RISC-V | 4-8 | Contributors | Medium |
| Functional | Merge supported-chips docs (CB:87549) | 0.5 | Contributor | Low |
| Performance | Boot-time measurement, then Zbb/vector memcpy and lz4 | 2-4 | Contributor | Low |
| CI/CD | riscv64 board-farm runner access | 2-3 | RISE or board owner | Low |

## 15. References

- [coreboot homepage](https://www.coreboot.org/)
- [coreboot source repository](https://review.coreboot.org/coreboot.git)
- [coreboot leadership](https://coreboot.org/leadership.html)
- [coreboot releases](https://coreboot.org/releases/)
- [coreboot RISC-V architecture documentation](https://doc.coreboot.org/arch/riscv/index.html)
- [coreboot builders documentation](https://doc.coreboot.org/infrastructure/builders.html)
- [coreboot MAINTAINERS (GitHub mirror)](https://raw.githubusercontent.com/coreboot/coreboot/main/MAINTAINERS)
- [coreboot GSoC RISC-V blog posts](https://blogs.coreboot.org/blog/tag/risc-v/)
- [Earliest RISC-V commit found, xcompile](https://github.com/coreboot/coreboot/commit/b9a0809faeeef67e46cda17cf8f7a839c6fe614c)
- [coreboot Jenkins (qa.coreboot.org)](https://qa.coreboot.org/)
- [Jenkins job coreboot-gerrit](https://qa.coreboot.org/job/coreboot-gerrit/)
- [Gitiles log for src/arch/riscv](https://review.coreboot.org/plugins/gitiles/coreboot/+log/HEAD/src/arch/riscv)
- [libpayload riscv64 commit mirror](https://git.erebion.eu/forgejo/erebion/coreboot/src/commit/82f9c593ab1e25d27ece3ac775e1d209030ce3c4)
- [OpenSBI coreboot documentation](https://qemu.googlesource.com/opensbi/+show/HEAD/docs/external/coreboot.md)
- [coreboot-gerrit mailing list archive](https://mail.coreboot.org/hyperkitty/list/coreboot-gerrit@coreboot.org/)
- [coreboot 4.22 qemu-riscv documentation](https://dokk.org/documentation/coreboot/4.22.01/mainboard/emulation/qemu-riscv/)
- [HiFive Unleashed out-of-tree port (hardenedlinux)](https://github.com/hardenedlinux/coreboot-HiFiveUnleashed)
- [oreboot](https://github.com/oreboot/oreboot)
- [PyPI coreboot lookup (404)](https://pypi.org/pypi/coreboot/json)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [Debian coreboot sources](https://sources.debian.org/api/src/coreboot/)
- [RISE blog](https://riseproject.dev/blog/)
- [RISE members](https://riseproject.dev/members/)
- [RISE webinar post, 2026-11-18](https://riseproject.dev/2026/11/18/join-our-community-webinar-on-thursday-december-10/)
- [RISE firmware-wg issue 15, coreboot for SiFive Unmatched](https://github.com/riseproject-dev/firmware-wg/issues/15)
- [RISE firmware-wg issue 33, coreboot and LinuxBoot](https://github.com/riseproject-dev/firmware-wg/issues/33)
- [RISE firmware-wg issue 36, coreboot for StarFive VisionFive2](https://github.com/riseproject-dev/firmware-wg/issues/36)
- Gerrit changes (each at review.coreboot.org/c/coreboot/+/N): [96146](https://review.coreboot.org/c/coreboot/+/96146), [96135](https://review.coreboot.org/c/coreboot/+/96135), [96134](https://review.coreboot.org/c/coreboot/+/96134), [95858](https://review.coreboot.org/c/coreboot/+/95858), [95226](https://review.coreboot.org/c/coreboot/+/95226), [93581](https://review.coreboot.org/c/coreboot/+/93581), [92950](https://review.coreboot.org/c/coreboot/+/92950), [91881](https://review.coreboot.org/c/coreboot/+/91881), [91021](https://review.coreboot.org/c/coreboot/+/91021), [90601](https://review.coreboot.org/c/coreboot/+/90601), [90600](https://review.coreboot.org/c/coreboot/+/90600), [90064](https://review.coreboot.org/c/coreboot/+/90064), [89646](https://review.coreboot.org/c/coreboot/+/89646), [89558](https://review.coreboot.org/c/coreboot/+/89558), [88215](https://review.coreboot.org/c/coreboot/+/88215), [88187](https://review.coreboot.org/c/coreboot/+/88187), [87549](https://review.coreboot.org/c/coreboot/+/87549), [83697](https://review.coreboot.org/c/coreboot/+/83697), [81308](https://review.coreboot.org/c/coreboot/+/81308), [33619](https://review.coreboot.org/c/coreboot/+/33619)
