---
title: Xen
parent: Project Reports
color: yellow
dependencies:
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: GNU binutils
    relation: build-dependency
    criticality: critical
  - name: GNU make
    relation: build-dependency
    criticality: critical
  - name: QEMU
    relation: test-dependency
    criticality: critical
  - name: expect
    relation: test-dependency
    criticality: optional
  - name: OpenSBI
    relation: runtime-dependency
    criticality: critical
---

{% include dependency-graph.html slug="dependencies" subset="xen" %}

# Xen

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** yellow<br/>
**Scope:** RISC-V (riscv64/linux) support status for Xen<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Xen is a type-1 hypervisor. Upstream is [xen.git on xenbits](https://xenbits.xen.org/git-http/xen.git); the project homepage is [xenproject.org](https://xenproject.org/). Xen is not developed on GitHub (GitHub holds only mirrors and forks). Work is done as patch series on the xen-devel mailing list, so a "PR" in this report is a patch series and "merged" means a commit on upstream master. There is no issue tracker usage for the RISC-V port other than one completed GitLab item (see Section 11).

Governance: Xen Project is a Linux Foundation Collaborative Project ([governance page](https://xenproject.org/about/governance/)). It is a meritocracy with an Advisory Board (non-technical), a Safety Committee, Maintainers, Committers, a Security Team and a Leadership Team. Decisions follow review-then-commit with maintainer approval, +2..-2 voting, lazy consensus, and a 2/3 majority for project-wide votes. Contributions use DCO sign-off, no CLA. Members listed on xenproject.org include AMD, ARM, AWS, Boeing, EPAM, Ford, Honda, Renesas, Vates and XenServer. The code license is not named on the governance page; the page says new sub-projects should use a compatible license, ideally GPLv2 [NEEDS VERIFICATION: license not confirmed on the governance page].

Community stance on new ports: Data not available: no stated community position on new ports was found [NEEDS VERIFICATION]. The governance page mentions a new CPU architecture only as an example that could justify a separate sub-project. The practical evidence of acceptance is that RISC-V development has been merged continuously from 2021 to 2026-12-03 and that [MAINTAINERS](https://raw.githubusercontent.com/xen-project/xen/master/MAINTAINERS) has a RISCV section with status "Supported".

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2020-01 | RFC "xen: beginning support for RISC-V" (Bobby Eshleman, Dan Robertson, Alistair Francis), not merged; Andrew Cooper noted "very large downstream interest" | [lore](https://lore.kernel.org/xen-devel/cover.1579615303.git.bobbyeshleman@gmail.com/) |
| 2021-02 | "Minimal build for RISCV" series (Connor Davis) | [lore](https://lore.kernel.org/xen-devel/20210226030833.uugfojf5kkxhlpr7@thewall/T/) |
| 2021-06-09 | f5035d480f "xen: add files needed for minimal riscv build" (first RISC-V commit; head.S is an infinite loop), first in RELEASE-4.16.0 | xen.git |
| 2022-05/06 | Xie Xun RISC-V port thread, not merged | [lore](https://lore.kernel.org/all/ab42b2b2309874e5c3a42ce04e2f94e4409284a7.1653977696.git.xiexun162534@gmail.com/T/) |
| 2022-12 | Oleksii Kurochko series "Add minimal RISC-V Xen build and build testing", including CI jobs; 7eef80e06ed2 "asm/page-bits.h" (author Alistair Francis) merged 2022-12-28 | [lore](https://lore.kernel.org/all/cover.1671789736.git.oleksii.kurochko@gmail.com/) |
| 2023-02 to 2024-12 | csr.h, byteorder.h, irq.h, cmpxchg.h, printk, fixmap, bootinfo from DTB, host DT unflattening merged (4.18 to 4.20) | commits listed in Section 15 |
| 2025-03-06 | 60def0d6e49f drop CONFIG_RISCV_ISA_RV64G; 2025-06-02 b3d5fad63a Svpbmt made mandatory | xen.git |
| 2025-07-10 | a8b85fabf609 external interrupt handling (APLIC + IMSIC), co-developed with Romain Caritey (Microchip) | xen.git |
| 2025-12-16 | p2m initialization (45434df6082e), mfn_valid and page ownership helpers (e98811b97a8a) | xen.git |
| 2025-12-29 / 2026-01-06 | legacy SBI and base SBI extension for guests (vSBI) | xen.git |
| 2026-02 to 2026-03 | HFENCE.VVMA TLB flush, VSATP/HGATP context-switch handling, exception tables | xen.git |
| 2026-05-07 | Linux kernel loading (f6a20eda9212), DOMAIN_BUILD_HELPERS enabled | xen.git |
| 2026-05-22 | Vates/XCP-ng blog: dom0 boot, xl info/list/create working in downstream branch olkur/xen dev-riscv-support-guest-domains, "not yet upstream" | [blog](https://xcp-ng.org/blog/2026/05/22/xen-on-risc-v-dom0-boot-hypercalls-and-docker-toolchain/) |
| 2026-09-03 | Vates post "Xen on RISC-V just ran on real hardware" (only the title is known; content not verified) [NEEDS VERIFICATION] | [blog](https://xcp-ng.org/blog/2026/09/03/xen-on-risc-v-just-ran-on-real-hardware/) |
| 2026-09-09 | AIA init, per-vCPU IMSIC state, IMSIC/APLIC guest DT nodes | xen.git |
| 2026-09-23 | initial dom0less infrastructure (1043866f84f3), IRQ routing for passthrough (baf59543bf59) | xen.git |
| 2026-10-27 | A/D-bit fixes in Xen page-table mappings; exception-table lookup for any trap in Xen context | xen.git |
| 2026-12-03 | d1c9dda4eb59 latest riscv commit (vSBI FID print fix) | xen.git |

Key contributors: Oleksii Kurochko authored 246 of 341 commits touching xen/arch/riscv, Andrew Cooper 25, Jan Beulich (SUSE) 18, Baptiste Le Duc (Vates) 10, Anthony Perard 5. 117 of the 341 commits are dated since 2026-01-01. Connor Davis and Alistair Francis (Western Digital) authored the earliest commits. Employers of Kurochko and Davis are not shown in MAINTAINERS and were not verified. Most commits carry an Acked-by from Jan Beulich.

Is it fully upstream? The hypervisor code is upstream. Dom0, the toolstack and guest scheduling are not (Sections 4 and 6). The commit counts are not independently verified [NEEDS VERIFICATION].

## 3. Upstream Support Tier

No architecture tier policy was found on the governance page. SUPPORT.md contains no match for "risc", so RISC-V has no SUPPORT.md entry [NEEDS VERIFICATION]. The only status signal is MAINTAINERS section RISCV: "S: Supported", files config/riscv64.mk and xen/arch/riscv/, no M: maintainer, four R: reviewers (Alistair Francis, Baptiste Le Duc, Connor Davis, Oleksii Kurochko). "THE REST" maintainers cover it. The MAINTAINERS status is the file's maintenance status, not the SUPPORT.md feature-support level. Discrepancy: MAINTAINERS says Supported, while the port cannot run guests upstream and SUPPORT.md lists nothing.

Evidence: CI cross-builds riscv64 and runs a QEMU smoke boot (Section 7). No official riscv64 binary is published and no distribution ships one (Section 8).

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Upstream tier statement | Data not available | Data not available | None in SUPPORT.md; MAINTAINERS "Supported" |
| Hypervisor boots | Data not available | Data not available | QEMU smoke only |
| Dom0 / domU upstream | Data not available | Data not available | No (stubs, see Section 4) |
| Ubuntu 26.04 packages | Xen 4.20 | Xen 4.20 | None (xen-doc only) |

## 4. Technical Architecture and RISC-V-Specific Subsystems

Xen RISC-V is a 64-bit-only hypervisor port using the H extension. The tree (xen/arch/riscv) holds about 30 .c/.S files and 55 headers (about 14.3k lines including headers) at HEAD 7865b57. A scan found no JIT, SIMD or vector code: the FPU is deliberately disabled in the hypervisor (head.S). Assembly is limited to riscv64/head.S (104 lines), entry.S (101) and xen.lds.S (183). Scale used: full = implemented and wired in; partial = implemented with gaps; missing = BUG_ON or -EOPNOTSUPP stub.

Required ISA extensions (Xen panics at boot without them, per [booting.txt](https://gitlab.com/xen-project/xen/-/raw/master/docs/misc/riscv/booting.txt)): I, M, A, Zicsr, Zifencei, H, Zbb, Svpbmt; C only when CONFIG_RISCV_ISA_C=y (default). Zihintpause stopped being required on 2026-09-30. AIA (SSAIA, APLIC + IMSIC) is the interrupt path; no PLIC driver exists.

| Component | riscv64 state | Notes |
|---|---|---|
| Boot, head.S, trap entry | full | OpenSBI handoff: a0 hart id, a1 DTB |
| Xen MMU, fixmap, vmap, pt | full | guest-facing ops (xenmem_add_to_physmap_one, share_xen_page_with_guest) are BUG_ON stubs |
| DT, bootinfo, cpufeature | full | cpufeature.c 768 lines |
| Traps | partial | VS ecall, illegal insn, IRQs, extable; no guest page-fault handler or hypercall dispatcher found (not exhaustive) |
| Interrupts (AIA) | full | aia.c, imsic.c, aplic.c, vaplic.c; IRQ ownership TODOs; passthrough guest IRQ callbacks BUG_ON; _IRQ_GUEST branch in do_IRQ() is BUG() |
| Timer | partial | send_timer_event, domain_set_time_offset stubs |
| vSBI | partial | base and legacy done; no HSM, IPI, RFENCE for guests found |
| p2m, VMID, HFENCE | partial | p2m.c 1621 lines; TODOs on shared static constraint and PTE write batching |
| Domain/vCPU | partial | context_switch, continue_running, startup_cpu_idle_loop, arch_set_info_guest, arch_initialise_vcpu, arch_vcpu_reset, arch_domain_teardown and others are BUG_ON stubs |
| SMP | partial | __cpu_up, __cpu_disable, __cpu_die are stubs; no SBI HSM use found |
| Domain building | partial | dom0less and Linux Image loading exist; construct_hwdom returns -EOPNOTSUPP |
| Hypercalls, domctl | missing | arch_do_domctl, arch_do_physinfo stubs |
| vm_event, grant tables, XSM, livepatch | missing | disabled in riscv64_defconfig |
| IOMMU | missing | no driver found |
| Platforms | partial | CONFIG_QEMU_PLATFORM only; no real-board platform file |

stubs.c holds 43 functions that only BUG_ON("unimplemented"). Comparison with amd64 and arm64: Data not available: x86 and Arm trees were not inspected; both are mature ports that run guests, which is general knowledge and not verified here [NEEDS VERIFICATION].

## 5. Build System, Cross-Compilation, and Toolchain

Xen uses GNU make, Kconfig and autoconf; no cmake. Minimums from the [README](https://gitlab.com/xen-project/xen/-/raw/master/README): GCC 12.2+ and binutils 2.39+ for RISC-V 64, GNU make 3.80+, POSIX awk, bison, flex, python. No Clang minimum is given for RISC-V and no Clang RISC-V invocation was found. The README gives no reason for the version numbers. Why: [arch.mk](https://gitlab.com/xen-project/xen/-/raw/master/xen/arch/riscv/arch.mk) probes the assembler for the h and zihintpause extensions and always adds _zicsr_zifencei_zbb to -march (rv64ima[c], -mabi=lp64, -mstrict-align, -mcmodel=medany). Debian 12 ships GCC 12.2, matching the minimum.

Cross build as CI does it (the exact make line is not confirmed from the script; the sequence is inferred) [NEEDS VERIFICATION]:

```
export XEN_TARGET_ARCH=riscv64
export CROSS_COMPILE=riscv64-linux-gnu-
make -C xen tiny64_defconfig
make -j$(nproc) -C xen olddefconfig
make -j$(nproc) -C xen
```

Output is xen/xen and xen/xen-syms. tiny64_defconfig sets RISCV_64, DEBUG, DEBUG_INFO, EXPERT, QEMU_PLATFORM and disables BOOT_TIME_CPUPOOLS, GRANT_TABLE, VM_EVENT, COVERAGE, LIVEPATCH, XSM. The toolstack (./configure && make world) is not built for riscv64; all CI jobs are HYPERVISOR_ONLY=y.

QEMU usage (from [qemu-smoke-riscv64.sh](https://gitlab.com/xen-project/xen/-/raw/staging/automation/scripts/qemu-smoke-riscv64.sh)): `qemu-system-riscv64 -M virt,aia=aplic-imsic -cpu rv64,svpbmt=on -smp 1 -nographic -m 2g -kernel binaries/xen`. No QEMU minimum version is stated. The Debian 13 container installs bison, build-essential, checkpolicy, flex, gcc-riscv64-linux-gnu, python3-minimal, qemu-system-riscv64 and expect ([dockerfile](https://gitlab.com/xen-project/xen/-/raw/master/automation/build/debian/13-riscv64.dockerfile)). Known build failures: none found; CI pipeline pass/fail status was not checked. Vates provides a downstream Docker image baptleduc/xen-riscv64-trixie and build environment [xcp-ng/hypervisor-dev](https://github.com/xcp-ng/hypervisor-dev) [NEEDS VERIFICATION].

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | riscv64 upstream (2026-12-04) |
|---|---|
| Hypervisor boot on QEMU | Yes (CI smoke test) |
| Dom0 | No (construct_hwdom -EOPNOTSUPP); downstream branch reports dom0 boot |
| DomU via dom0less | Scaffolding merged; vCPU context switch and scheduling are stubs |
| Toolstack (xl/libxl, xenstored) | Not built for RISC-V |
| Grant tables, vm_event, XSM, livepatch | Disabled/missing |
| Device passthrough | IRQ routing merged for APLIC MSI + IMSIC only; no IOMMU driver found |
| SMP | Secondary CPU bring-up stubbed |
| Real hardware | No upstream documentation; Vates 2026-09-03 post claims real-hardware run [NEEDS VERIFICATION] |

Functional gaps: cannot schedule guests or run dom0 through upstream alone. Hardware gap: platforms without H, Zbb, Svpbmt or AIA cannot run Xen. Performance gaps: Data not available: no benchmark data was found; this is not evidence that none exist. Security hardening: UBSAN is enabled in CI; no other hardening data was gathered. Floating-point: FPU disabled in hypervisor; no semantics issues found.

## 7. CI/CD Infrastructure

CI is GitLab only; no Buildbot or Jenkins for riscv64 found. Sources (staging branch): [build.yaml](https://gitlab.com/xen-project/xen/-/raw/staging/automation/gitlab-ci/build.yaml), [test.yaml](https://gitlab.com/xen-project/xen/-/raw/staging/automation/gitlab-ci/test.yaml), [qemu-smoke-riscv64.sh](https://gitlab.com/xen-project/xen/-/raw/staging/automation/scripts/qemu-smoke-riscv64.sh), and the Debian 12 and 13 riscv64 dockerfiles.

- Build jobs (cross-build on x86_64 runners, tiny64_defconfig, HYPERVISOR_ONLY=y): debian-12-riscv64-gcc, debian-12-riscv64-gcc-debug, debian-13-riscv64-gcc, debian-13-riscv64-gcc-debug (adds CONFIG_UBSAN=y, UBSAN_FATAL=y), debian-13-riscv64-gcc-randconfig (fixed options BOOT_TIME_CPUPOOLS=n, COVERAGE=n, EXPERT=y, GRANT_TABLE=n, LIVEPATCH=n, QEMU_PLATFORM=y, VM_EVENT=n, XSM=n).
- Test job: qemu-smoke-riscv64-gcc runs the smoke script in debian:13-riscv64, needs debian-13-riscv64-gcc-debug, passes on serial string "All set up". Xen alone: no dom0, no guest.
- No clang riscv64 job, no native riscv64 runners, no real hardware. No RISE runner usage found.
- History: jobs added in Dec 2022 ([patch](https://lists.xen.org/archives/html/xen-devel/2022-12/msg01776.html)); 227e68a9bf (2025-02-07) UBSAN activated; aad6ebf059 (2025-08-09) and 80a7a325bd (2025-09-11) moved to Debian Trixie; bd9bda5055 (2025-03-06) dropped debian:11-riscv64.
- Not checked: pipeline pass/fail status; allow_failure flags on riscv jobs (allow_failure hits at build.yaml lines 238, 542, 548 were not attributed).

| | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI exists | Data not available | Data not available | Yes, GitLab cross-build + QEMU smoke |
| Native runners | Data not available | Data not available | No |
| Guest boot test | Data not available | Data not available | No |

## 8. Distribution and Release Status

No riscv64 release artifact is published by upstream. Checks (2026-12-04):

- PyPI: [xen](https://pypi.org/pypi/xen/json) returns HTTP 404; no wheel. RISE wheel builder lists 75 packages and Xen is not among them.
- Ubuntu 26.04 (resolute): Xen 4.20.2+7-g1badcf5035-2build2 is built for amd64, amd64v3 and arm64 only (Launchpad). riscv64 has only arch-independent xen-doc; a package index scan also showed xen-tools 4.9.2-1build2 for riscv64, which is a different (arch-all) package version and not a hypervisor. No xen-hypervisor, xen-utils or libxen on riscv64.
- Debian: buildd.debian.org reports "riscv64 is not present in the architecture list set by the maintainer" for xen on sid; trixie has 4.20.4+63 ([sources.debian.org](https://sources.debian.org/src/xen/)).
- Arch Linux RISC-V ([archriscv](https://archriscv.felixc.at)): no xen package in extra, core or unsupported.
- Fedora: Data not available: not searched.

To get a working binary a user must cross-build the hypervisor from source (Section 5). The result boots under QEMU and cannot run guests upstream. Downstream branches (Vates) are required for dom0/domU.

## 9. Dependencies

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| GCC | build-dependency, critical; needs >= 12.2 | Ubuntu 26.04 gcc 4:15.2.0-5ubuntu1, gcc-riscv64-linux-gnu | not assessed | Ubuntu-published | see [gcc report](project-reports/gcc.md) |
| GNU binutils | build-dependency, critical; needs >= 2.39 | Ubuntu 2.46-3ubuntu2 | not assessed | Ubuntu-published | see [binutils report](project-reports/gnu-binutils.md) |
| GNU make | build-dependency, critical; >= 3.80 | Data not available: not checked in the Ubuntu index | not assessed | not assessed | Data not available |
| QEMU | test-dependency, critical; smoke test needs virt,aia=aplic-imsic and svpbmt=on | qemu-system-misc 1:10.2.1+ds-1ubuntu3 (provides qemu-system-riscv64) | used by Xen CI | not assessed | see [qemu report](project-reports/qemu.md) |
| expect | test-dependency, optional; drives console.exp | expect 5.45.4-4build1 | not assessed | Ubuntu-published | Data not available |
| OpenSBI | runtime-dependency, critical; head.S takes the OpenSBI handoff | Data not available: not checked in the Ubuntu index; QEMU virt provides it by default [NEEDS VERIFICATION] | not assessed | not assessed | Data not available |

Additional build tools in the RISC-V CI container, all in Ubuntu 26.04 riscv64: bison 3.8.2, flex 2.6.4, checkpolicy 3.9, python3-minimal 3.14.3 (see [python report](project-reports/python.md)). Toolstack libraries not built for RISC-V today (zlib, ncurses, uuid-dev, json-c or yajl, libaio, glib 2.0, pixman, libfdt, libnl, bzip2, xz, lzo2, zstd, lz4, ACPICA iasl, iproute2, bridge-utils, OCaml, systemd) are all in the Ubuntu 26.04 riscv64 archive, so none blocks a future toolstack port. Reports exist for [zlib](project-reports/zlib.md), [bzip2](project-reports/bzip2.md), [xz](project-reports/xz.md), [zstd](project-reports/zstd.md), [lz4](project-reports/lz4.md); [linux-kernel](project-reports/linux-kernel.md) matters for dom0/domU kernels. Name mismatches: ocaml-nox no longer exists (use ocaml); qemu-system-riscv64 ships in qemu-system-misc. Per-dependency riscv64 test and upstream release status were not assessed. Package availability is from the Ubuntu ports Packages.gz indexes. No dependency blocks the existing hypervisor build or smoke test. Linux guest support for Xen on RISC-V is a separate effort (Jan 2025 RFC from rt-rk, [patch](https://patchew.org/Xen/e4a649a7fdfc8fcf5f48a0bc4e76e5d546078083.1736868605.git.Slavisa.Petrovic@rt-rk.com)); its merge status was not verified.

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [xen-project/xen #131](https://gitlab.com/xen-project/xen/-/work_items/131) | RISCV basic exception handling implementation | opened, label Status::COMPLETED | n/a | feature item, created 2023-01-29, not a bug |

No correctness or performance bugs were confirmed. The coverage is incomplete: no bug or benchmark reports were found, the wiki and lore threads were not reviewed, no RISC-V label matches exist in the tracker (label name may differ), and open xen-devel series were not enumerated [NEEDS VERIFICATION]. This is absence of evidence, not evidence of absence. Recent small fixes on master (APLIC hart index, IMSIC MMIO regset bounds, disabled CPU node skipping, base ISA check fix 783ccc3b48df) show ongoing maintenance.

## 12. Objections and Upstream Blockers

Stated objections: none found; lore threads were not reviewed, only commit messages [NEEDS VERIFICATION]. Technical blockers: the stubs listed in Section 4 (context switch, SMP, hypercalls, domctl, dom0 construction, grant tables), no IOMMU, no non-IMSIC guest interrupt delivery, no upstream toolstack. Hardware blocker: H, Zbb, Svpbmt and AIA are mandatory. Organizational: no M: maintainer for RISCV in MAINTAINERS; most work comes from one author (246 of 341 commits), a concentration risk. Downstream work (Vates) is not yet upstream. Acceptance probability: upstream merging is continuous and reviewed by SUSE and Vates, so continued acceptance is likely, but no source states a timeline for Dom0 or toolstack support.

## 13. Readiness Assessment

- **Color:** yellow (build-only-ci)
- **Release provider:** none

Justification: Upstream GitLab CI cross-builds the riscv64 hypervisor on x86_64 runners ([build.yaml](https://gitlab.com/xen-project/xen/-/raw/staging/automation/gitlab-ci/build.yaml)). The only execution is a QEMU smoke boot of Xen alone, passing on the string "All set up" ([test.yaml](https://gitlab.com/xen-project/xen/-/raw/staging/automation/gitlab-ci/test.yaml)); there is no test suite, dom0, guest or real hardware, so it counts as build-only. No riscv64 release artifact is published and Ubuntu 26.04 ships Xen 4.20 only for amd64 and arm64, so the release provider is none. The port is hypervisor-only and not production-ready; MAINTAINERS lists RISCV as "Supported" while the toolstack, Dom0 and grant tables are missing upstream.

Pending work that could change the grade: active upstream merging (117 of 341 xen/arch/riscv commits since 2026-01-01; latest d1c9dda4eb on 2026-12-03) of dom0less, AIA, vSBI, p2m and Linux kernel loading. Vates/XCP-ng report dom0 and domU boot with xl info/list/create only in downstream branches (olkur/xen dev-riscv-support-guest-domains) plus a 2026-09-03 post on real hardware, neither verified here. Upstreaming Dom0, toolstack support and richer CI (guest boot tests) would raise the grade. No RISE involvement found (RISE blog index not verified, no riseproject-dev Xen work, not in the RISE wheel builder). Gaps: gitweb, wiki and lore content not reviewed; availability of the xcp-ng blog post is inconsistent between checks [NEEDS VERIFICATION]; CI pass/fail status was not checked.

## 14. Investment Analysis

RISE check: no RISE blog post, repository, runner use or funding for Xen was found; the RISE blog index was not verified, so this is not exhaustive [NEEDS VERIFICATION]. Work below is not covered by RISE as far as found. Effort figures are estimates by the author, not from sources [NEEDS VERIFICATION].

### 14.1 Functional Enablement

Replace the stubs that block guest execution: vCPU context switch and idle loop, SMP bring-up via SBI HSM, hypercall dispatch and domctl, dom0 construction, grant tables, then xl/libxl and xenstored on riscv64. Most is upstream-coordinated with the Vates engineers already doing it downstream.

### 14.2 Performance Optimization

No benchmark data exists in the sources found. Establish a baseline on hardware with H, Zbb, Svpbmt and AIA before sizing any optimization.

### 14.3 CI/CD Infrastructure

Add guest-boot and dom0less tests to the QEMU job, a native or hardware runner, and a Clang job. Current CI is cross-build plus a Xen-only smoke boot.

### 14.4 Ecosystem Enablement

Distribution packaging (Debian/Ubuntu riscv64 in the maintainer architecture list) after toolstack support exists; all toolstack library dependencies are already available on riscv64 in Ubuntu 26.04.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Context switch, SMP, hypercalls, domctl | 40 | Upstream / Vates, shared | Critical |
| Functional | Dom0 construction and grant tables | 20 | Upstream / Vates, shared | High |
| Functional | xl/libxl and xenstored port | 20 | Upstream / Vates, shared | High |
| CI/CD | Guest-boot tests in QEMU CI, hardware runner | 8 | Investor / upstream | High |
| Ecosystem | Debian and Ubuntu riscv64 packaging | 6 | Distro maintainers | Medium |
| Performance | Baseline benchmarks on real hardware | 4 | Investor | Medium |

## 15. References

- [Xen upstream repository](https://xenbits.xen.org/git-http/xen.git) (commits cited by SHA in Section 2)
- [Xen Project homepage](https://xenproject.org/)
- [Xen governance](https://xenproject.org/about/governance/)
- [MAINTAINERS (GitHub mirror)](https://raw.githubusercontent.com/xen-project/xen/master/MAINTAINERS)
- [README (GitLab mirror)](https://gitlab.com/xen-project/xen/-/raw/master/README)
- [docs/misc/riscv/booting.txt](https://gitlab.com/xen-project/xen/-/raw/master/docs/misc/riscv/booting.txt)
- [xen/arch/riscv/arch.mk](https://gitlab.com/xen-project/xen/-/raw/master/xen/arch/riscv/arch.mk)
- [automation/gitlab-ci/build.yaml](https://gitlab.com/xen-project/xen/-/raw/staging/automation/gitlab-ci/build.yaml)
- [automation/gitlab-ci/test.yaml](https://gitlab.com/xen-project/xen/-/raw/staging/automation/gitlab-ci/test.yaml)
- [automation/scripts/qemu-smoke-riscv64.sh](https://gitlab.com/xen-project/xen/-/raw/staging/automation/scripts/qemu-smoke-riscv64.sh)
- [13-riscv64.dockerfile](https://gitlab.com/xen-project/xen/-/raw/master/automation/build/debian/13-riscv64.dockerfile)
- [GitLab issue #131](https://gitlab.com/xen-project/xen/-/work_items/131)
- [2020 RFC thread](https://lore.kernel.org/xen-devel/cover.1579615303.git.bobbyeshleman@gmail.com/)
- [2021 minimal build thread](https://lore.kernel.org/xen-devel/20210226030833.uugfojf5kkxhlpr7@thewall/T/)
- [2022 Xie Xun thread](https://lore.kernel.org/all/ab42b2b2309874e5c3a42ce04e2f94e4409284a7.1653977696.git.xiexun162534@gmail.com/T/)
- [2022 Kurochko cover letter](https://lore.kernel.org/all/cover.1671789736.git.oleksii.kurochko@gmail.com/)
- [2022 CI patch](https://lists.xen.org/archives/html/xen-devel/2022-12/msg01776.html)
- [Linux Xen guest RFC (patchew)](https://patchew.org/Xen/e4a649a7fdfc8fcf5f48a0bc4e76e5d546078083.1736868605.git.Slavisa.Petrovic@rt-rk.com)
- [XCP-ng blog 2023-02-07](https://xcp-ng.org/blog/2023/02/07/current-xen-risc-v-support-status/)
- [XCP-ng blog 2023-05-23](https://xcp-ng.org/blog/2023/05/23/new-xen-updates-on-risc-v/)
- [XCP-ng blog 2024-09-23](https://xcp-ng.org/blog/2024/09/23/advancing-xen-on-risc-v-key-updates/)
- [XCP-ng blog 2026-05-22](https://xcp-ng.org/blog/2026/05/22/xen-on-risc-v-dom0-boot-hypercalls-and-docker-toolchain/)
- [XCP-ng blog 2026-09-03](https://xcp-ng.org/blog/2026/09/03/xen-on-risc-v-just-ran-on-real-hardware/)
- [xcp-ng/hypervisor-dev](https://github.com/xcp-ng/hypervisor-dev)
- [PyPI xen](https://pypi.org/pypi/xen/json)
- [Ubuntu package search](https://packages.ubuntu.com/search?keywords=Xen&suite=resolute&searchon=names&section=all)
- [Debian sources](https://sources.debian.org/src/xen/)
- [Arch Linux RISC-V](https://archriscv.felixc.at)
- [RISE project](https://riseproject.dev)
- [RISE members](https://riseproject.dev/members/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
