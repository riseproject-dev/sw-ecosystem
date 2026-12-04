---
title: EDK2
parent: Project Reports
color: yellow
dependencies:
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: LLVM
    relation: build-dependency
    criticality: optional
  - name: binutils
    relation: build-dependency
    criticality: critical
  - name: Python
    relation: build-dependency
    criticality: critical
  - name: ACPICA
    relation: build-dependency
    criticality: critical
  - name: OpenSSL
    relation: runtime-dependency
    criticality: critical
  - name: Mbed TLS
    relation: runtime-dependency
    criticality: optional
  - name: QEMU
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="edk2" %}

# EDK2

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** yellow (build-only-ci)<br/>
**Scope:** RISC-V (riscv64/linux) support status for EDK2<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

EDK2 (EDK II, [tianocore/edk2](https://github.com/tianocore/edk2)) is the TianoCore firmware development environment for the UEFI and PI specifications. It is not a library or runtime: it builds UEFI firmware images (for RISC-V, `RISCV_VIRT_CODE.fd` and `RISCV_VIRT_VARS.fd` for the QEMU virt machine). There is no JIT and no SIMD dispatch. The build system is its own (edksetup.sh, BaseTools make, python `build`); there is no CMake or configure.

- License: BSD-2-Clause-Patent (License.txt). Some bundled third-party code and OvmfPkg carry additional licenses.
- Governance: package-maintainer based, documented in [Maintainers.txt](https://github.com/tianocore/edk2/blob/master/Maintainers.txt). Patches go to the edk2-devel list; maintainers review and push. No foundation hosting (Linux Foundation, Apache, Eclipse) was found in Maintainers.txt or ReadMe.rst. Not verified: the exact relationship to the UEFI Forum.
- Corporate sponsors visible in Maintainers.txt: Intel, Microsoft, Arm, Qualcomm, Loongson, Byosoft, Red Hat, Xen Project.
- Contributor mix, from the most recent 300 commits (to 2026-10-14), counted by author email domain: microsoft.com 81, arm.com 47, gmail.com 25, intel.com 23, kernel.org 13, newfw.com 12, ami.com 11, qti.qualcomm.com 10, redhat.com 9, google.com 9, oss.qualcomm.com 8, linaro.org 8. Per-commit authors were not tallied.
- RISC-V maintainership: the RISCV64 architecture and OvmfPkg RiscVVirt have Sunil V L (Qualcomm, oss.qualcomm.com) as maintainer and Andrei Warkentin (personal address) as reviewer.
- RISE: EDK2/TianoCore is not a RISE member. [riseproject.dev/members](https://riseproject.dev/members/) lists Qualcomm and Red Hat as Premier members, both of which appear among EDK2 contributors.
- Stance on new ports: open. LoongArch64 and RISC-V were added with a company-sponsored maintainer, CI coverage and a QEMU virt reference platform. No written policy on new ports was found (Maintainers.txt, ReadMe.rst and .github checked); the expectation is inferred from how those two ports were added [NEEDS VERIFICATION].

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2020-02-01 | First attempt "riscv: Add RISC-V support" (PR #326), closed unmerged | [PR #326](https://github.com/tianocore/edk2/pull/326) |
| 2020-02-28 | Earliest commit mentioning RISC-V: "FatPkg: Add RISC-V architecture for EDK2 CI" (Abner Chang, HPE, BZ:2562); same-day commits for FmpDevicePkg and NetworkPkg CI | [edk2 commit history](https://github.com/tianocore/edk2/commits/master) |
| 2020-04-03 | PR #495 "RISC-V edk2 code change for CI: Part-1" merged | [PR #495](https://github.com/tianocore/edk2/pull/495) |
| 2020-05-07 | PR #596 "EDK2 RISC-V all patches reviewed" merged | [PR #596](https://github.com/tianocore/edk2/pull/596) |
| 2020-06-24 | PR #726 BaseTools external definitions for RISC-V assembly build merged | [PR #726](https://github.com/tianocore/edk2/pull/726) |
| 2020-09-29 | PR #969 BaseTools RISCV64 binding merged | [PR #969](https://github.com/tianocore/edk2/pull/969) |
| 2021-06-29 | PR #1738 GenFw RISCV GOT/PLT relocations merged (Sunil V L, then Ventana) | [PR #1738](https://github.com/tianocore/edk2/pull/1738) |
| 2023-02 to 2023-03 | stable202302 includes QEMU virt support (OvmfPkg/RiscVVirt) per a Buildroot patch; PRs #4064, #4118 and #4149 merged 2023-02-23, 2023-03-08 and 2023-03-16 (release membership inferred from dates only) | [Buildroot patch](https://buildroot.uclibc.org/lists/buildroot/2023-September/359478.html) |
| 2023-07-15 | PR #4647 MMU patch set (Tuan Phan) merged | [PR #4647](https://github.com/tianocore/edk2/pull/4647) |
| 2023-12-19 | PR #5164 Cache Management Operations merged | [PR #5164](https://github.com/tianocore/edk2/pull/5164) |
| 2024-07-15 | PR #5802 Zkr DRNG support merged | [PR #5802](https://github.com/tianocore/edk2/pull/5802) |
| 2025-07-15 | PR #11135 PEI booting merged | [PR #11135](https://github.com/tianocore/edk2/pull/11135) |
| 2025-08-29 | PR #11448 Secure Boot and TPM for RiscVVirt merged | [PR #11448](https://github.com/tianocore/edk2/pull/11448) |
| 2025-12-02 | PR #11332 DynamicTablesPkg RISC-V support merged | [PR #11332](https://github.com/tianocore/edk2/pull/11332) |
| 2026-02-24 | PR #12138 CpuTimerLib constructor fix merged (fixes #11747) | [PR #12138](https://github.com/tianocore/edk2/pull/12138) |
| 2026-11-25 | PR #13426 Universal Payload FIT image support on RISCV64 merged | [PR #13426](https://github.com/tianocore/edk2/pull/13426) |

Key contributors: Abner Chang (HPE, original port and CI), Sunil V L (Ventana, now Qualcomm; maintainer), Tuan Phan (MMU, Ventana then Qualcomm per issue CCs), Andrei Warkentin (reviewer). The port was first developed in edk2-staging/RISC-V-V2 and then upstreamed (see [patchew series](https://patchew.org/EDK2/20221014164836.1513036-1-sunilvl@ventanamicro.com/20221014164836.1513036-33-sunilvl@ventanamicro.com)). Documentation lives in [riscv-uefi-edk2-docs](https://github.com/riscv/riscv-uefi-edk2-docs).

Fully upstream: yes for the QEMU virt platform and the architecture libraries. Hardware ports (StarFive VisionFive 2, Penglai, SiFive U540) are outside mainline (see Section 8). The date the first `RiscV64/` port code merged was not confirmed. PR totals: 118 merged, 126 closed unmerged, 19 open at 2026-12-04.

## 3. Upstream Support Tier

No formal tier policy exists: no PLATFORMS.md, SUPPORT.md or tiering document was found in the repository. Architecture status is expressed through Maintainers.txt sections (AARCH64, RISCV64, LOONGARCH64) and CI coverage. The RISC-V platform is `OvmfPkg/RiscVVirt/RiscVVirtQemu.dsc` (SUPPORTED_ARCHITECTURES = RISCV64), QEMU virt only. The README platform CI tables read list ArmVirt, Emulator and Ovmf only, with no RISC-V entry.

| Aspect | amd64 (X64) | arm64 (AARCH64) | riscv64 |
|---|---|---|---|
| Maintainers.txt section | Yes (package-level) | Yes, 3 maintainers (Qualcomm, Google/kernel.org, Arm) | Yes, 1 maintainer (Qualcomm) and 1 reviewer |
| Package CI build | Yes | Yes | Yes (cross-build) |
| Unit tests in CI | Yes (X64 only) | No | No |
| Platform boot test in CI | Yes (OVMF) per README tables [NEEDS VERIFICATION] | Not verified | No (QEMU_SKIP=TRUE) |
| Official binaries | Source-only releases as far as checked | Same | Same; distro packages only |

## 4. Technical Architecture and RISC-V-Specific Subsystems

EDK2 is organised by package, not by arch/ directory. 142 files have riscv in their path, about 18,753 lines in riscv-path .c/.h/.S/.inc files (HEAD ad45ea45, 2026-12-03). The build baseline is rv64gc (`-mabi=lp64 -mcmodel=medany -mno-relax`). No RVV, Zba, Zbb, Zbc, Zbs or Zve code exists (only false-positive matches).

| Component | Location | riscv64 status and ISA extensions | Quality |
|---|---|---|---|
| BaseLib assembly | MdePkg/Library/BaseLib/RiscV64 (pause, breakpoint, interrupts, cache mgmt, MMU, SetJump/LongJump, SwitchStack, SpeculationBarrier, MemoryFence, timer) | Complete; RV64I, Zicsr, Zifencei | Scalar, hand-written |
| Cache maintenance | MdePkg/Library/BaseCacheMaintenanceLib/RiscVCache.c (355 lines) | Zicbom for flush/clean; invalidate path prints "Zicbom not supported" and has TODOs on block size and CPU HOB | Mostly complete, partial gap |
| RNG | BaseRngLib/RiscV (Seed.S, Rng.c) | Zkr seed CSR 0x15, gated by PcdRiscVFeatureOverride | Complete |
| FPU init | BaseCpuLib/RiscV/InitializeFpu.S | F/D | Complete |
| Synchronization | BaseSynchronizationLib/RiscV64/Synchronization.S | A extension atomics | Complete; #10403 questions SyncIncrement/SyncDecrement return values |
| SBI | BaseRiscVSbiLib, SBI serial libs, DxeRiscvMpxy (679 lines), DxeRiscvRasAgentClient (686 lines) | SBI BASE/TIME/HSM, MPXY, RAS agent | Complete |
| MMU | UefiCpuPkg/Library/BaseRiscVMmuLib (789 lines) | Sv39, Sv48, Sv57 (prefers Sv57, then Sv48, then Sv39) | Complete; Sv57 hang on one board (#13232) |
| Timer | CpuTimerDxeRiscV64, RiscV64CpuTimerLib | Sstc (stimecmp) when PCD bit set, else SBI timer | Complete |
| Exceptions | CpuExceptionHandlerLib/RiscV (ExceptionHandlerAsm.S, ExceptionLib.c, Backtrace.c) | Trap entry, backtrace | Complete |
| PE/COFF and GenFw | BasePeCoffLib/RiscV, BaseTools GenFw Elf64Convert.c | RISC-V relocations | Complete |
| Platform | OvmfPkg/RiscVVirt (PlatformPei, PlatformSecLib, PlatformBootManagerLib, Capsule, SecureBootDefaultKeysInit) | QEMU virt | Complete |
| ACPI generation | DynamicTablesPkg/Acpi/RiscV (RHCT 1217 lines, MADT 783 lines, PLIC/APLIC SSDT) and FdtHwInfoParserLib/RiscV | RISC-V ACPI tables | Complete, active development |
| UEFI Payload | UefiPayloadPkg RiscV64 entry, BlSupportDxe, RiscV64TimerLib | FIT payload (merged 2026-11-25) | New |
| Crypto | CryptoPkg | RISCV64 listed in .inf module lists and CrtLibSupport.h only; no riscv64-specific optimised paths | Generic C |
| LZMA | MdePkg/library | No riscv64-specific optimised path | Generic C |

JIT: none. SIMD dispatch: none. The riscv64 scalar implementation is the whole implementation, because the project has no arch-specific vector code on any architecture in the areas examined.

Data not available: per-component comparison with amd64 and arm64 (only the riscv64 tree was inventoried). The one cross-arch fact known: CryptoPkg supports IA32|X64|AARCH64|RISCV64|LOONGARCH64 and OpenSSL/Mbed TLS use generic C paths on riscv64 [NEEDS VERIFICATION for x86/arm assembly paths].

## 5. Build System, Cross-Compilation, and Toolchain

Source: [OvmfPkg/RiscVVirt/README.md](https://github.com/tianocore/edk2/blob/master/OvmfPkg/RiscVVirt/README.md) and BaseTools/Conf/tools_def.template. Build documentation files BUILDING.md, INSTALL, docs/building.md, CMakeLists.txt and Dockerfile.riscv64 do not exist in edk2.

GCC build:

```
export WORKSPACE=`pwd`
export GCC_RISCV64_PREFIX=riscv64-linux-gnu-
export PACKAGES_PATH=$WORKSPACE/edk2
export EDK_TOOLS_PATH=$WORKSPACE/edk2/BaseTools
source edk2/edksetup.sh --reconfig
make -C edk2/BaseTools
source edk2/edksetup.sh BaseTools
build -a RISCV64 --buildtarget RELEASE -p OvmfPkg/RiscVVirt/RiscVVirtQemu.dsc -t GCC
```

CLANGDWARF build: same, with `export CLANGDWARF_BIN=/usr/bin/` instead of the GCC prefix and `-t CLANGDWARF`. CLANGPDB is not defined for RISCV64 in tools_def.template (RISCV64 definitions found: GCC and CLANGDWARF only); issue #13028 "Add CLANGPDB compiler and linker flags for RISCV64" was closed 2026-08-26.

Toolchain requirements and reasons (tools_def.template header comments):
- GCC tag: "GCC 5 with LTO support", targeting riscv64-linux-gnu among others. The file gives no reason for the minimum beyond LTO.
- CLANGPDB and CLANGDWARF: Clang 9 or above; CLANGDWARF also needs lld.
- iasl (ACPICA, acpica-tools) is needed for ACPI tables; nasm is optional.
- Flags: `-march=rv64gc`, `-mabi=lp64`, `-mcmodel=medany`, `-mno-relax`, `-fno-builtin`, `-fno-stack-protector`, `-fno-unwind-tables`; linker `-Wl,-melf64lriscv,--oformat=elf64-littleriscv,--no-relax`.
- Python 3.12 is the CI default (.azurepipelines/templates/defaults.yml); requirements are in pip-requirements.txt.
- CI container: fedora-43-test with gcc 15.2.1 (x86, arm, aarch64, riscv, loongarch64) per the container Readme.

QEMU usage: minimum QEMU 8.1 (or commit 7efd65423a, separate pflash devices). Pflash images must be 32 MiB (`truncate -s 32M RISCV_VIRT_CODE.fd`, same for VARS). Representative invocation: `qemu-system-riscv64 -M virt,pflash0=pflash0,pflash1=pflash1,acpi=off -m 4096 -smp 2 -serial mon:stdio ... -blockdev node-name=pflash0,driver=file,read-only=on,filename=RISCV_VIRT_CODE.fd -blockdev node-name=pflash1,driver=file,filename=RISCV_VIRT_VARS.fd ...`. `acpi=off` is recommended because Linux guest ACPI consumer support is a work in progress. `-bios` (custom OpenSBI fw_dynamic.bin) is only valid with TCG; under KVM, OpenSBI is provided by KVM and `-bios` is rejected.

Known build failures: #11715 (CLANGDWARF RELEASE RiscVVirtQemu, clang 20.1.8, output FD about 8.5 MB instead of 2 MB, QEMU faults at epc 0x0, open); #12206 (RISCVVIRT_PEI_BOOTING build crashes with `ASSERT Hob.c(229): HobStart != NULL`, open); #10284 (OpensslLib with EC services fails to build for RISCV64, missing intrinsic, open); #9200 (GCC 12 build failure, closed). CLANGDWARF and CLANGPDB CI was added by PR #11886 (merged 2026-03-17).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | riscv64 | Evidence |
|---|---|---|
| QEMU virt platform boot | Yes | OvmfPkg/RiscVVirt README |
| Secure Boot | Yes | PR #11448, #12205 |
| TPM2/TCG2 | Yes, fixed after #11360 | PRs #11448, #12248, #13083 |
| Capsule firmware update | Yes | PR #10975 |
| Paging Sv39/48/57 | Yes | BaseRiscVMmuLib.c |
| RNG (Zkr) | Yes | PRs #10992, #12785 |
| PXE boot option | Missing | Issue #12095 (open) |
| Multi-core init | In review | PR #12492 (open) |
| IOMMU driver | In review | PR #12314, #12676, #13622 (open) |
| PPTT | In review | PR #13505, #13628 (open) |
| Standalone MM | Not upstream | PRs #11414, #11465, #11966, #11973 closed unmerged; PoC only per RISE wiki |
| RAS | Merged | PR #12128 (2026-05-26) |
| Real hardware | Not in mainline | See Section 8 |

Functional gaps: PXE boot option on RISCV64 (#12095), multi-hart bring-up in firmware (PR #12492 still open), StandaloneMm, confidential computing AP-TEE (#10499), mainline support for physical boards. Performance gaps: Data not available. No benchmark data was found, and no edk2 issues match "riscv benchmark" or "riscv slow". As firmware with no SIMD paths, a delta from missing vector code is not expected, but this was not measured. Security hardening: Secure Boot and TPM exist; stack-check for RISCV64 (PR #11932) was closed unmerged; Zicfilp detection in GenFW was merged (PR #11649). NaN and floating-point semantics: 0 hits for "riscv nan floating" in edk2 issues; none found.

## 7. CI/CD Infrastructure

Source: edk2 HEAD ad45ea45 (2026-12-03). GitHub Actions has no riscv references (none anywhere in .github). All workflows run on x86 GitHub-hosted runners. No .gitlab-ci.yml, Jenkinsfile or .cirrus.yml exists.

RISCV64 CI exists only as Azure Pipelines, cross-built on x86:
- [.azurepipelines/Ubuntu-GCC.yml](https://github.com/tianocore/edk2/blob/master/.azurepipelines/Ubuntu-GCC.yml): triggers on PRs to master and stable/*, plus daily cron `0 7 * * *`. `arch_list: "IA32,X64,AARCH64,RISCV64,LOONGARCH64"`, vm_image ubuntu-24.04, container fedora-43-test:b562821. Builds MdePkg, MdeModulePkg, NetworkPkg, CryptoPkg (DEBUG and RELEASE), SecurityPkg and others. Unit tests run on X64 only.
- .azurepipelines/Ubuntu-CLANGDWARF.yml: daily cron only, `arch_list: "IA32,X64,AARCH64,RISCV64"`.
- OvmfPkg/PlatformCI/.azurepipelines/Ubuntu-GCC.yml: matrix job `QEMU_RISCV64_DEBUG` builds `OvmfPkg/RiscVVirt/RiscVVirtQemu.dsc` with `Run.Flags: "QEMU_SKIP=TRUE"`. QEMU is not run, so there is no boot test. A CLANGDWARF variant runs daily.
- .pytool/CISettings.py `GetArchitecturesSupported()` includes RISCV64.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Package build in CI | Yes | Yes | Yes (cross) |
| Native runner | x86 | Not found | None |
| Unit tests | Yes | Not verified (PR #12070 added AArch64 host tests, merged 2026-07-31) | No |
| Platform boot test | Not verified here | Not verified here | No (QEMU_SKIP=TRUE) |
| CLANGDWARF build | Yes | Yes | Yes (daily) |

RISE runners: no EDK2 usage found. The RISE blog ([category/blog](https://riseproject.dev/category/blog/), 2025-12-17 to 2026-11-23) has no EDK2 post; the contents of the runner posts (2026-03-24, 2026-05-12) were not verified. Hardware used: none for RISC-V. Cross-build only is inferred from the YAML. Not verified: the container toolchain contents and the Azure DevOps run history. The Ubuntu-24 container Dockerfile builds QEMU with riscv64-softmmu and riscv64-linux-user targets, but no use in a test job was found.

## 8. Distribution and Release Status

- Upstream releases: Data not available: the list of release assets. Tags only: edk2-stable202611, 202608, 202605, 202602, 202511. Upstream releases appear to be source-only [NEEDS VERIFICATION]. Issue [#11324](https://github.com/tianocore/edk2/issues/11324) requests publishing release artifacts (open).
- PyPI: no `edk2` project ([pypi.org/pypi/edk2/json](https://pypi.org/pypi/edk2/json) returned Not Found). RISE wheel_builder index has no edk2 package.
- Ubuntu 26.04 (resolute): no package named "EDK2" was found. Packages under other names (ovmf, qemu-efi-riscv64) were not checked.
- Distros shipping riscv64 firmware: [Arch edk2-riscv64](https://archlinux.org/packages/extra/any/edk2-riscv64/) (202605-1; extra-testing has 202608-1), [Alpine edk2](https://pkgs.alpinelinux.org/package/v3.23/community/riscv64/edk2), [Fedora edk2-shell-riscv64](https://packages.fedoraproject.org/pkgs/edk2/edk2-shell-riscv64), Buildroot, Nixpkgs.
- Hardware ports outside mainline: [StarFive VisionFive 2](https://github.com/starfive-tech/edk2/wiki/Quick-Start-Guide), [Penglai](https://github.com/Penglai-Enclave/PenglaiZone/blob/main/edk2/README.md), SiFive U540 (riscv-uefi-edk2-docs). The older SctPkg RISCV64 patches (edk2-test) are on listman.redhat.com.

To get a working binary: install a distro package (Arch, Alpine, Fedora, Buildroot, Nixpkgs) for the QEMU virt platform, or build from source per Section 5 with a riscv64 GCC or clang+lld cross-toolchain. For real hardware, use a vendor fork.

## 9. Dependencies

edk2 is cross-compiled and not built natively on riscv64. The manifest is .gitmodules (15 submodules) plus pip-requirements.txt. Release versions labelled "Ubuntu" below come from the Ubuntu 26.04 "resolute" riscv64 Packages index. "Not verified" means no build or test was run.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| GCC | build-dependency (critical); GCC5 toolchain tag needs GCC with LTO; riscv64 cross GCC 15.2.1 in the Fedora 43 CI container | Yes (CI cross-builds RISCV64) | Data not available | Data not available | Data not available |
| LLVM | build-dependency (optional); CLANGDWARF needs clang 9+ and lld | CLANGDWARF CI daily; #11715 reports a broken RELEASE image with clang 20.1.8 | Data not available | Data not available | Data not available |
| binutils | build-dependency (critical); GCC objcopy and linker (`--no-relax`, `-melf64lriscv`) | Used by CI cross-builds | Data not available | Data not available | Data not available |
| Python | build-dependency (critical); `build` tool and Stuart CI, Python 3.12 CI default | Host-side tool, runs on the build host | Data not available | Data not available | Data not available |
| ACPICA | build-dependency (critical); iasl for ACPI tables (acpica-tools) | Host-side tool | Data not available | Data not available | Data not available |
| OpenSSL | runtime-dependency (critical); BaseCryptLib backend, submodule at CryptoPkg/Library/OpensslLib/openssl | Built by edk2 CI for RISCV64; OpenSSL #29357 (cross-compile with no-deprecated) closed 2025-12 | Upstream has a riscv64 job; #30880 test_lhash flaky (open); #22166 closed | Ubuntu: libssl3t64 3.5.5-1ubuntu3 | 22 riscv64 issues; open: #25334, #20980, #30880. See [openssl report](project-reports/openssl.md) (blue) |
| Mbed TLS | runtime-dependency (optional); MbedTlsLib alternative backend | Not verified | Not verified | Ubuntu: libmbedtls-dev 3.6.5-0.1ubuntu2 | 1 riscv64 issue, Mbed-TLS/mbedtls#9003 (title "Issue Building MbedTLS 3.6.0 on Fedora", RISC-V link unchecked); edk2 #12947 (upgrade to 4.1 LTS) open |
| QEMU | test-dependency (optional); riscv64-softmmu for RiscVVirt, min version 8.1 | Built from source in the Ubuntu-24 CI container | Not used for RISCV64 tests in CI (QEMU_SKIP=TRUE) | Data not available | Data not available |
| Brotli | compression (firmware volume decompression, BaseTools) | Not verified | Not verified | Ubuntu: brotli 1.2.0-3build1 | google/brotli#1637 open: no riscv64 CI. [brotli report](project-reports/brotli.md) (yellow) |
| Oniguruma | regex (RegularExpressionDxe) | Not verified, pure C | Not verified | Ubuntu: libonig5 6.9.10-1build1 | 0 riscv64 issues |
| Jansson | JSON (Redfish) | Not verified | Not verified | Ubuntu: libjansson4 2.14-2build4 | 0 riscv64 issues |
| googletest | host-based unit test framework | Not verified | Not verified | Ubuntu: googletest 1.17.0-1build1 | googletest#3756 open (GetThreadCountTest fails on riscv64). [googletest report](project-reports/googletest.md) (yellow) |
| cmocka (edk2 fork) | unit test mocking | Not verified | Not verified | Ubuntu has upstream libcmocka0 2.0.2-1; the fork is not packaged | 0 riscv64 issues in the fork |
| libfdt | device tree parsing, essential for RiscVVirt | Not verified | Not verified | Ubuntu: libfdt1, device-tree-compiler 1.7.2-2ubuntu1 | 0 riscv64 issues |
| libspdm | SPDM device security | Not verified | Not verified | Not packaged in Ubuntu | 4 riscv64-matching issues, all closed |
| subhook | function hooking for host unit tests | riscv64 support unknown [NEEDS VERIFICATION] | Not verified | Not packaged | Not checked |
| MIPI SyS-T | system trace | Not verified | Not verified | Not packaged | 0 riscv64 issues |
| TPM reference (TCG) and transfer-list-library | TcgTpmPkg TpmLib; ArmTransferListLib (Arm-specific) | Not checked | Not checked | Not checked | Not checked |

Crypto deep-dive: edk2 lists RISCV64 in CryptoPkg SUPPORTED_ARCHITECTURES and builds OpenSSL for it with generic C. OpenSSL has riscv64-specific issues (#25334 requires both _zknd and _zkne to speed up AES; #20980 AES without Zkn is not constant time). edk2 #10284 (missing intrinsic in OpensslLib with EC services) remains open. PR #12980 fixed MbedTLS UINTPTR_MAX, SIZE_MAX and intptr_t (merged 2026-08-31). No dependency has a confirmed riscv64 build blocker for edk2.

## 11. Known Bugs and Active Issues

Data not available: issue comment threads; entries below reflect issue titles and bodies only [NEEDS VERIFICATION].

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#11538](https://github.com/tianocore/edk2/issues/11538) | LoadImage causes a store access fault on RISCV64 | Open, 7 comments | High (reporter urgency) | Regression chainloading from Limine; stval and sp 0xAFAF... poison pattern; bisect inconclusive |
| [#12206](https://github.com/tianocore/edk2/issues/12206) | OVMF crashes early with RISCVVIRT_PEI_BOOTING | Open, 2 comments | Medium | Worked in stable202511; bisect points to c27b555439 (CpuTimerLib constructor); reverting it with 3c61d7e081 fixes it. Same library as #11747 |
| [#13232](https://github.com/tianocore/edk2/issues/13232) | Page fault after SV57 causes hang on UR DP-1000 inside KVM | Open, 2 comments | High (hang) | Instruction access page fault in CpuDxeRiscV64 after Sv57 enabled; reporter's workaround disables Sv57 |
| [#11715](https://github.com/tianocore/edk2/issues/11715) | RISC-V OVMF built with CLANGDWARF fails to load in QEMU | Open, 11 comments | High for clang users | FD is about 8.5 MB instead of 2 MB; fault_fetch at epc 0x0 |
| [#12095](https://github.com/tianocore/edk2/issues/12095) | PXE boot option missing on RISCV64 | Open, 3 comments | Medium | libvirt riscv64 virt |
| [#10499](https://github.com/tianocore/edk2/issues/10499) | RISC-V AP-TEE Confidential Computing Extension for UEFI | Open | Low | Feature request |
| [#10284](https://github.com/tianocore/edk2/issues/10284) | OpensslLib with EC services fails to build for RISCV64 | Open | Medium | Missing intrinsic |
| [#10152](https://github.com/tianocore/edk2/issues/10152) | Add RISCV64 support to RngDxe and BaseRngLib | Open | Low | Likely addressed by PRs #12785 and #10992 (current state not verified) |
| [#10403](https://github.com/tianocore/edk2/issues/10403) | Probable wrong return values in RISC-V SyncIncrement/SyncDecrement | Open | Possible correctness | Unverified |
| [#12680](https://github.com/tianocore/edk2/issues/12680) | ECC check crashes with IndexError on BaseRiscV64CpuTimerLib/CpuTimerLib.c | Open | Low | CI tooling issue |
| [#11747](https://github.com/tianocore/edk2/issues/11747) | BaseRiscV64CpuTimerLib not safe for OS-runtime | Closed | Was high | Crash in gRT->GetTime under virtual addressing; fixed by PR #12138 (merged 2026-02-24) |
| [#11360](https://github.com/tianocore/edk2/issues/11360) | TCG2/TPM2 support on RISC-V does not work | Closed | Was medium | Followed by PRs #11448, #12248, #13083 |

Correctness bugs: #11538 (memory fault), #11747 and #12206 (HOB and timer handling at runtime and boot), #13232 (Sv57), #10403 (atomic return values, unverified). Also open: #9952 (invalid flash BlockIo under qemu, from 2020).

## 12. Objections and Upstream Blockers

- Stated objections: none found. No upstream objection to RISC-V was located. Not verified: issue comment threads, so this is limited to titles and bodies.
- Technical blockers: none structural. Open items are the issues in Section 11 plus unmerged PRs for multi-core init (#12492), IOMMU (#12314, #12676, #13622) and PPTT (#13505). The StandaloneMm RISC-V PRs (#11414, #11465, #11966, #11973) were closed unmerged; the RISE wiki marks the PoC "Upstreaming NA" (2024-01-08).
- Organizational blockers: a single listed RISCV64 maintainer (Sunil V L, Qualcomm) and one reviewer. Maintainers.txt lists "Maintainers wanted" for NetworkPkg and SecurityPkg. EDK2 is not a RISE member.
- Acceptance probability: high for further RISC-V code. 118 RISC-V-related PRs merged, including 19 open at 2026-12-04 and many merged in November 2026.

## 13. Readiness Assessment

- **Color:** yellow (build-only-ci)
- **Release provider:** distro

Justification: upstream CI builds RISCV64 but never runs it. [Ubuntu-GCC.yml](https://github.com/tianocore/edk2/blob/master/.azurepipelines/Ubuntu-GCC.yml) cross-builds RISCV64 on x86 Azure agents (unit tests are X64 only), and the OvmfPkg RiscVVirt platform job sets QEMU_SKIP=TRUE, so there is no boot test. No GitHub Actions workflow mentions riscv. Upstream releases are source-only as far as known [NEEDS VERIFICATION], and riscv64 firmware is shipped by distros ([Arch edk2-riscv64](https://archlinux.org/packages/extra/any/edk2-riscv64/), [Alpine](https://pkgs.alpinelinux.org/package/v3.23/community/riscv64/edk2), Fedora edk2-shell-riscv64, Buildroot, Nixpkgs). EDK2 is not an optimization-purpose project (UEFI firmware, no JIT or SIMD dispatch). RISC-V is first-class in the code (142 riscv-path files, about 18.7k lines, [Maintainers.txt](https://github.com/tianocore/edk2/blob/master/Maintainers.txt) lists a RISCV64 maintainer), but the color depends on CI evidence.

Pending work that could change the grade: the grade is as of 2026-12-04, confidence medium. Caveats: Data not available for the upstream release assets and the RISE firmware-wg repo; not verified: the Azure DevOps run history and container toolchain. Open upstream issues: #12206, #11538, #11715, #13232. Open PRs add RISC-V work: #13622 (RIMT generator), #13626 (RiscVVirtDynTables platform), #13505 (PPTT), #12314 (IOMMU driver), #12492 (multicore init). Adding a QEMU boot test to the QEMU_RISCV64 platform CI job would raise the grade to blue. RISE involvement is indirect: the Firmware WG has items EDK2_00_02 (StandaloneMmPkg PoC) and EDK2_00_08 (MMU support); there is no RISE runner use or blog post, and EDK2/TianoCore is not a RISE member.

## 14. Investment Analysis

RISE prior work checked first: the Firmware WG tracks EDK2_00_01 (MultiArchUefiPkg, Intel, code-complete [NEEDS VERIFICATION]), EDK2_00_02 (StandaloneMmPkg PoC, development complete, upstreaming NA) and EDK2_00_08 (Sv39/Sv48/Sv57 MMU support, which is now in tree). No RISE-funded EDK2 work was confirmed. Data not available: the firmware-wg issues and project board, so some items may be tracked there. Effort figures below are engineering estimates, not sourced.

### 14.1 Functional Enablement

Fix open runtime bugs (#11538, #13232, #12206, #11715), add the PXE boot option (#12095), and help land the in-flight PRs (#12492 multicore, #12314 IOMMU, #13505 PPTT). Real-hardware platforms are outside mainline; upstreaming a hardware platform is a larger separate item.

### 14.2 Performance Optimization

Not applicable as a firmware project. No benchmark data exists and no SIMD code is present. No work sized.

### 14.3 CI/CD Infrastructure

Add a QEMU boot test to the QEMU_RISCV64 platform CI job (currently QEMU_SKIP=TRUE) and a riscv64 unit-test job (currently X64 only). This is the item that moves the grade from yellow to blue. Native RISE runners are not in use by edk2 today.

### 14.4 Ecosystem Enablement

No dependent package ecosystem. Provide upstream or RISE-built firmware artifacts (see #11324) so users need not rely on distros.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| CI/CD | QEMU boot test in QEMU_RISCV64 platform CI job | 3 | Chip company with CI maintainers (Sean Brogan, Joey Vagedes) | Critical |
| CI/CD | riscv64 unit-test job | 4 | Chip company | Medium |
| Functional | Triage and fix #11538 and #13232 (store and Sv57 faults) | 6 | Chip company with RISCV64 maintainer | High |
| Functional | Fix CLANGDWARF RELEASE image (#11715) | 3 | Chip company | High |
| Functional | PXE boot option (#12095) | 2 | Chip company | Medium |
| Functional | Review and help land #12492, #12314, #13505 | 4 | Chip company with maintainer | Medium |
| Functional | Mainline hardware platform port for the company's SoC | 16 | Chip company | Medium |
| Ecosystem | Release artifacts for riscv64 firmware (#11324) | 2 | Chip company, distro maintainers | Low |

## 15. References

- [tianocore/edk2 repository](https://github.com/tianocore/edk2)
- [Maintainers.txt](https://github.com/tianocore/edk2/blob/master/Maintainers.txt)
- [OvmfPkg/RiscVVirt README](https://github.com/tianocore/edk2/blob/master/OvmfPkg/RiscVVirt/README.md)
- [OvmfPkg/RiscVVirt tree (googlesource mirror)](https://qemu.googlesource.com/edk2/+/refs/heads/master/OvmfPkg/RiscVVirt)
- [.azurepipelines/Ubuntu-GCC.yml](https://github.com/tianocore/edk2/blob/master/.azurepipelines/Ubuntu-GCC.yml)
- [Issue #11538](https://github.com/tianocore/edk2/issues/11538), [#11715](https://github.com/tianocore/edk2/issues/11715), [#11747](https://github.com/tianocore/edk2/issues/11747), [#11360](https://github.com/tianocore/edk2/issues/11360), [#12206](https://github.com/tianocore/edk2/issues/12206), [#13232](https://github.com/tianocore/edk2/issues/13232), [#12095](https://github.com/tianocore/edk2/issues/12095), [#11324](https://github.com/tianocore/edk2/issues/11324)
- [Pull requests #12138](https://github.com/tianocore/edk2/pull/12138), [#13426](https://github.com/tianocore/edk2/pull/13426), [#11332](https://github.com/tianocore/edk2/pull/11332), [#11448](https://github.com/tianocore/edk2/pull/11448)
- [Buildroot patch referencing stable202302 RISC-V support](https://buildroot.uclibc.org/lists/buildroot/2023-September/359478.html)
- [Patchew: staging series](https://patchew.org/EDK2/20221014164836.1513036-1-sunilvl@ventanamicro.com/20221014164836.1513036-33-sunilvl@ventanamicro.com)
- [Patchew: original staging port](https://patchew.org/EDK2/1567593797-26216-1-git-send-email-abner.chang@hpe.com/)
- [riscv-uefi-edk2-docs](https://github.com/riscv/riscv-uefi-edk2-docs)
- [Arch edk2-riscv64](https://archlinux.org/packages/extra/any/edk2-riscv64/)
- [Alpine edk2 riscv64](https://pkgs.alpinelinux.org/package/v3.23/community/riscv64/edk2)
- [Fedora edk2-shell-riscv64](https://packages.fedoraproject.org/pkgs/edk2/edk2-shell-riscv64)
- [StarFive VisionFive 2 EDK2 quick start](https://github.com/starfive-tech/edk2/wiki/Quick-Start-Guide)
- [Penglai EDK2 README](https://github.com/Penglai-Enclave/PenglaiZone/blob/main/edk2/README.md)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog category](https://riseproject.dev/category/blog/)
- [RISE Firmware Projects wiki index](https://lf-rise.atlassian.net/wiki/spaces/HOME/pages/8589425/Firmware+Projects)
- [EDK2_00_01 MultiArchUefiPkg](https://wiki.riseproject.dev/display/HOME/EDK2_00_01+-+MultiArchUefiPkg)
- [EDK2_00_02 StandaloneMmPkg PoC](https://lf-rise.atlassian.net/wiki/spaces/HOME/pages/8589266)
- [EDK2_00_08 MMU support](https://lf-rise.atlassian.net/wiki/spaces/HOME/pages/8586205/EDK2_00_08+-+MMU+support)
- [PyPI edk2 lookup](https://pypi.org/pypi/edk2/json)
- tianocore/edk2 (HEAD ad45ea45, 2026-12-03) and [tianocore/containers](https://github.com/tianocore/containers) (7fa47b14, 2026-11-09), source for CI, build and architecture-code findings.
