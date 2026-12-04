---
title: OpenBMC
parent: Project Reports
color: orange
dependencies:
  - name: Yocto Project
    relation: build-dependency
    criticality: critical
  - name: Boost
    relation: runtime-dependency
    criticality: critical
  - name: OpenSSL
    relation: runtime-dependency
    criticality: critical
  - name: zlib
    relation: runtime-dependency
    criticality: critical
  - name: nghttp2
    relation: runtime-dependency
    criticality: critical
  - name: nlohmann/json
    relation: runtime-dependency
    criticality: critical
  - name: systemd
    relation: runtime-dependency
    criticality: critical
  - name: Linux-PAM
    relation: runtime-dependency
    criticality: optional
  - name: TinyXML2
    relation: runtime-dependency
    criticality: optional
  - name: googletest
    relation: test-dependency
    criticality: optional
  - name: QEMU
    relation: test-dependency
    criticality: optional
  - name: U-Boot
    relation: runtime-dependency
    criticality: critical
  - name: BitBake
    relation: build-dependency
    criticality: critical
  - name: sdbusplus
    relation: runtime-dependency
    criticality: critical
  - name: CLI11
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="openbmc" %}

# OpenBMC

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange<br/>
**Scope:** RISC-V (riscv64/linux) support status for OpenBMC<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

OpenBMC is a Yocto/OpenEmbedded/BitBake firmware distribution for baseboard management controllers (BMCs). The repository [openbmc/openbmc](https://github.com/openbmc/openbmc) holds BitBake recipes and configuration, not a single compiled program. Its root contains bitbake, `upstream-layers/` (vendored openembedded-core, meta-openembedded, meta-arm, meta-raspberrypi, meta-security), the `meta-*` vendor layers, `setup`, `oe-init-build-env`, `openbmc-env`, `scripts/`, README.md, LICENSE and OWNERS. There is no CMakeLists.txt, setup.py, go.mod, Cargo.toml or package.json at the root. Individual component repositories (for example [bmcweb](https://github.com/openbmc/bmcweb), sdbusplus) are built by recipes.

Foundation and sponsors: [openbmc.org](https://www.openbmc.org/) lists Facebook, Google, IBM, Intel and Microsoft as founding organizations. The page does not explicitly state that OpenBMC is a Linux Foundation project; that is an inference [NEEDS VERIFICATION].

Governance ([community-membership.md](https://github.com/openbmc/docs/blob/master/community-membership.md)): the Technical Oversight Forum (TOF), elected by the community, is the technical authority. Roles (Code Contributor, Designated Reviewer, Platform Maintainer, Approver, Subproject Owner and others) are recorded in per-repo OWNERS files. The top-level OWNERS lists four owners. There is no MAINTAINERS or CODEOWNERS file.

License: the root LICENSE states components are under different licenses (a mix of MIT and GPLv2), pointing to LICENSE.GPL-2.0-only and LICENSE.MIT. That most OpenBMC project code is Apache-2.0 was not verified.

Contributors: over the last 1000 commits the author domains were yahoo.com 552 (mostly the automated bump bot), google.com 128, stwcx.xyz 73, quantatw.com 64, codeconstruct.com.au 44, amd.com 35, gmail.com 27, 9elements.com 16, nvidia.com 13, meta.com 9, intel.com 8 and ami.com 7. The `meta-*` layers show vendor involvement from amd, ampere, arm, aspeed, asrock, bytedance, delta, facebook, fii, google, hpe, ibm, ieisystem, ingrasys, intel-openbmc, inventec, nuvoton, nvidia, nxp, openpower, qualcomm, quanta, supermicro, tyan, ufispace, wistron and yadro. The real targets are ARM-based BMC SoCs (ASPEED, Nuvoton, NXP, AMD), with some ppc64le.

Community stance on new ports: the README says support of additional hardware "is always welcome" and that porting to a new platform "is a non-trivial undertaking". community-membership.md says a Platform Maintainer may be a precondition to accepting a new platform. No statement on new CPU architectures was found. Development happens on Gerrit (gerrit.openbmc.org) and the mailing list, which were not checked.

## 2. Port History and Upstreaming Timeline

There is no riscv64 port of OpenBMC. The first-party RISC-V history is two items.

| Date | Event | Source |
|---|---|---|
| 2021-05-17 | Commit c8bfc633ac "Add RISC-V QEMU targets" by Konstantin Aladyshev adds riscv32 and riscv64 to QEMU_TARGETS in meta-phosphor/conf/distro/include/phosphor-base.inc. It only builds QEMU system emulators on the build host. Merged. | [commit](https://github.com/openbmc/openbmc/commit/c8bfc633ac) |
| 2022-10 | Mailing-list thread "RISC-V Support in OpenBMC": a user asked whether OpenBMC supports RISC-V BMC controllers. Replies not verified. [NEEDS VERIFICATION] | [thread](https://lists.ozlabs.org/pipermail/openbmc/2022-October/032319.html) |
| 2024-08-13 | Commit 1ceb15e419 "meta-aspeed: Add ast2700 A1 support" is probably RISC-V-related through the AST2700 bootmcu files. Contents not verified. Merged. [NEEDS VERIFICATION] | [commit](https://github.com/openbmc/openbmc/commit/1ceb15e419) |

Earlier git-log matches for "risc-v" (first on 2019-02-22) are only poky, openembedded-core and meta-openembedded subtree updates. Of the 41 commits mentioning "riscv" and 33 mentioning "riscv64", nearly all are such bulk subtree updates.

Key contributor to RISC-V content: Konstantin Aladyshev (personal gmail address, employer not determined). Fully upstream: not applicable, since no riscv64 port exists. No GitHub issues or PRs matching "riscv", "riscv64" or "risc-v" were found; this is not independently confirmed. [NEEDS VERIFICATION]

## 3. Upstream Support Tier

No formal tier policy exists: no PLATFORMS.md, SUPPORT.md or docs/platforms directory. Supported machines are listed in meta-phosphor/docs/supported-machines.md. The README states CI runs the built image in an arm-softmmu QEMU model.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Tier policy | No formal tiers | No formal tiers | No formal tiers |
| BMC hardware targets | x86 QEMU target only (not verified in detail) | ASPEED, Nuvoton, NXP, AMD and others (32- and 64-bit ARM) | None |
| CI | Not verified | arm-softmmu QEMU per README | None found in-tree |
| Official binaries | Not verified | Built by OpenBMC CI [NEEDS VERIFICATION] | None |

## 4. Technical Architecture and RISC-V-Specific Subsystems

OpenBMC contains no first-party assembly, SIMD intrinsics, JIT or SIMD dispatch code. `vfloat32m1_t` does not occur, there is no `arch/riscv/` directory, no .S or .s files outside upstream-layers, and `__riscv` appears in zero files outside upstream-layers. "rvv" has 9 hits, all vendored upstream recipe lines or false positives inside key text.

First-party RISC-V items (3 files):

1. [meta-aspeed/conf/machine/ast2700_bootmcu.conf](https://github.com/openbmc/openbmc/tree/master/meta-aspeed) (7 lines): requires `conf/machine/include/riscv/tune-riscv.inc`, sets `DEFAULTTUNE = "riscv32nf"` (rv32imac_zicsr_zifencei), `BOOTMCU_MACHINE = "ibex-ast2700_defconfig"`, `BOOTMCU_FW_BINARY = "ast2700-ibex-spl.bin"`. It targets the RISC-V (Ibex) boot MCU inside the ASPEED AST2700. The main BMC cores remain ARM64.
2. meta-aspeed/conf/multiconfig/bootmcu.conf (4 lines): `MACHINE = "ast2700_bootmcu"` and a separate TMPDIR.
3. [phosphor-base.inc](https://github.com/openbmc/openbmc/blob/master/meta-phosphor/conf/distro/include/phosphor-base.inc) line 8: `QEMU_TARGETS ?= "arm aarch64 i386 riscv32 riscv64 ppc64le x86_64"`. Build-system setting only.

ast2700.inc line 63 sets `PREFERRED_PROVIDER_virtual/bootmcu ?= "bootmcu-spl"`, but no bootmcu-spl recipe exists in the tree. The boot-MCU build path therefore appears incomplete in-tree or supplied externally; not confirmed.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| BMC machine/distro target | Not assessed | Present (ASPEED, Nuvoton and others) | Missing |
| Hand-tuned assembly | None first-party | None first-party | Missing (none exists for any arch) |
| Intrinsics / SIMD | None first-party | None first-party | Missing (none exists for any arch) |
| Scalar fallback | n/a | n/a | n/a (no arch-specific C) |
| QEMU emulation target | Present | Present | Present (QEMU_TARGETS string only) |
| riscv32 AST2700 boot MCU | n/a | n/a | Present as config only (riscv32, not riscv64) |

Vendored upstream layers carry RISC-V support (about 417 files mention riscv): tune files in openembedded-core `meta/conf/machine/include/riscv/` (tunes riscv64gc, riscv64gcv, riscv32gc, riscv64nf and others; riscv64gcv is the RVV tune), qemuriscv32/64 machine configs, opensbi_1.9.bb, u-boot_2026.10.bb with riscv ISA config fragments, and patches (highway, mozjs, x265, webkitgtk, kexec, ruby). These are shared Yocto/OE work, not OpenBMC work.

## 5. Build System, Cross-Compilation, and Toolchain

OpenBMC builds through BitBake, not CMake. The README documents (Ubuntu host prerequisites: `sudo apt install git gcc g++ make file wget gawk diffstat bzip2 cpio chrpath zstd lz4 bzip2`):

```
git clone https://github.com/openbmc/openbmc && cd openbmc
. setup <machine> [build_dir]
bitbake obmc-phosphor-image
```

There is no riscv64 build documentation, toolchain file, Dockerfile.riscv64, BUILDING.md or `-DUSE_X=OFF` style flag set. No riscv64 Dockerfiles were found.

Derived, not documented by OpenBMC: `setup` adds `meta/conf/machine/qemu*.conf` to its machine list, so `. setup qemuriscv64` may select the OE-core qemuriscv64 machine. Read from the script, not run. Whether `obmc-phosphor-image` builds or boots on qemuriscv64 is untested and undocumented. [NEEDS VERIFICATION]

qemuriscv64 machine values (OE-core): `UBOOT_MACHINE = "qemu-riscv64_smode_defconfig"`, opensbi in EXTRA_IMAGEDEPENDS, `KERNEL_IMAGETYPE = "Image"`, `IMAGE_FSTYPES += "ext4.zst wic.qcow2"`, `QB_CPU:riscv64 = "-cpu rva23s64,pmp=true"`, `QB_MACHINE = "-machine virt"`, `QB_SMP = "-smp 4"`, `QB_DEFAULT_BIOS = "fw_dynamic.elf"` (fw_jump.elf can overlap the FDT address with a large kernel, YOCTO #16409). Default tune is riscv64gc.

Toolchain versions in this checkout are Yocto defaults: GCC 16.2, binutils 2.47, qemu-native 11.1.3. No riscv64-specific minimum is documented. The toolchain is built by BitBake, so no host cross compiler is needed.

Known limitations (openembedded-core ptest-packagelists.inc, "These tests don't yet pass for riscv64"): `PTESTS_PROBLEMS:append:riscv64` covers tcl, python3-cffi, lttng-tools, python3-numpy, perl, glib-2.0, zstd and libpcap. riscv32 additionally drops seccomp from DISTRO_FEATURES.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Real BMC hardware target in tree | Not assessed | Yes | No |
| obmc-phosphor-image build | Not assessed | Yes (CI per README) | Untested, undocumented |
| Boot MCU firmware | n/a | n/a | riscv32 config only, recipe not found in tree |

Functional gap: there is no riscv64 BMC target at all. No riscv64 hardware or SoC machine configuration exists in meta-phosphor/conf/machine or meta-evb.

Performance gaps: Data not available. No OpenBMC riscv64 benchmark was found. No issues about riscv64 performance were found. Absence of benchmarks is not verified. [NEEDS VERIFICATION]

Security hardening gaps: Data not available: nothing in the sources compared hardening features across architectures. NaN and floating-point semantics: Data not available; no matching issues were found.

## 7. CI/CD Infrastructure

OpenBMC has no GitHub Actions workflows. `.github/workflows/` does not exist; `.github/` holds only ISSUE_TEMPLATE/bug_report.md, ISSUE_TEMPLATE/question.md, pull_request_template.md and stale.yml (stale bot: 183 days to stale, 30 days to close). The root has no `.gitlab-ci.yml`, `Jenkinsfile` or `.cirrus.yml`, and no `.travis*`, `azure-pipelines*` or `.circleci`. None of `.github`, Jenkinsfile*, `.gitlab-ci.yml`, `.cirrus.yml` or `.circleci` mentions riscv (checked at HEAD 295a0fdc15f0, 2026-12-04).

The only riscv64 CI text is in the vendored `upstream-layers/meta-security/.gitlab-ci.yml` (lines 114-117): a `qemuriscv64` job extending `.base` that runs `kas build --target security-build-image kas/qemuriscv64.yml`. This is a QEMU build of meta-security images, build only. It is not OpenBMC CI: GitHub does not run `.gitlab-ci.yml`, and GitLab runs it only for the upstream meta-security project. `upstream-layers/meta-arm/.gitlab-ci.yml` and the vendored `.github/workflows` files in the upstream layers have no riscv lines and are inert in this repo.

OpenBMC's real CI is Jenkins (jenkins.openbmc.org) with Gerrit. It is not defined in this repo and was not checked, so a riscv64 job there cannot be ruled out. [NEEDS VERIFICATION] RISE runners: none used by OpenBMC.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| In-repo GitHub Actions | None | None | None |
| Jenkins/Gerrit CI | Not checked | Not checked (README: arm-softmmu QEMU) | Not checked |
| Vendored meta-security GitLab job | Not applicable | Not applicable | qemuriscv64 build, not OpenBMC CI |

## 8. Distribution and Release Status

- Ubuntu 26.04 (resolute) riscv64: no package named openbmc, python3-openbmc or libopenbmc in the main, universe, multiverse and restricted riscv64 Packages indexes from ports.ubuntu.com. The "bmc" matches (cbmc, jbmc, virtualbmc, python3-ibmcclient and others) are unrelated.- PyPI: the [openbmc](https://pypi.org/pypi/openbmc/json) package is an unrelated 2016 client library by Mark Hamzy (versions 1.0 to 1.2, sdist only, no wheels). The RISE wheel builder index lists the same sdists only.
- Arch Linux RISC-V: not listed (weak evidence; the status page was not confirmed to list packages).
- Debian: no exact "openbmc" match found on sources.debian.org.
- GitHub releases: Not verified. [NEEDS VERIFICATION] Git tags exist (v2.1 and later) but they are not release assets.

A user must build from source with BitBake. No riscv64 image is available, and building one is unsupported and untested.

## 9. Dependencies

Source of the list: BitBake recipes (for example [bmcweb_git.bb](https://github.com/openbmc/openbmc/tree/master/meta-phosphor/recipes-phosphor/interfaces) DEPENDS: boost cli11 gtest libpam libtinyxml2 nghttp2 nlohmann-json openssl sdbusplus zlib). "Built" below means a riscv64 binary is Published in Ubuntu resolute per Ubuntu resolute package data. Test and release status were not re-verified for these dependencies.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| Yocto Project | Build framework, qemuriscv64 machine and riscv tunes in OE-core | Data not available: no Yocto riscv64 build result was collected; riscv64 support exists in vendored OE-core configs | Data not available | Data not available | RISC-V maintainership in the Yocto Project mentioned on the RISE home page |
| Boost | C++ base libraries (bmcweb, sdbusplus, asio) | Built in Ubuntu (libboost-dev 1.90.0.1ubuntu3) | Not assessed | Not assessed | No riscv64 blockers found; see [project-reports/boost.md](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/boost.md) |
| OpenSSL | Crypto and TLS | Built in Ubuntu (libssl-dev 3.5.5-1ubuntu3) | Not assessed | Not assessed | 22 riscv64 issues exist upstream, not reviewed; see [project-reports/openssl.md](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/openssl.md) |
| zlib | Compression | Built in Ubuntu (zlib1g-dev 1:1.3.dfsg+really1.3.1-1ubuntu3) | Not assessed | Not assessed | No blockers found; see [project-reports/zlib.md](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/zlib.md) |
| nghttp2 | HTTP/2 for bmcweb | Built in Ubuntu (libnghttp2-dev 1.68.0-2) | Not assessed | Not assessed | No blockers found; see [project-reports/nghttp2.md](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/nghttp2.md) |
| nlohmann/json | JSON for bmcweb | Built in Ubuntu (nlohmann-json3-dev 3.12.0) | Not assessed | Not assessed | 1 upstream issue matches "riscv64", not read; no report file exists |
| systemd | Init, libsystemd for sdbusplus | Built in Ubuntu (libsystemd-dev 259.5-0ubuntu3) | Not assessed | Not assessed | No blockers found; no report file exists |
| Linux-PAM | Authentication (optional) | Built in Ubuntu (libpam0g-dev 1.7.0-5ubuntu3) | Not assessed | Not assessed | No blockers found; no report file exists |
| TinyXML2 | XML parsing (optional) | Built in Ubuntu (libtinyxml2-dev 11.0.0+dfsg-1build1) | Not assessed | Not assessed | No blockers found; no report file exists |
| googletest | Tests (optional) | Built in Ubuntu (libgtest-dev 1.17.0-1build1) | Not assessed | Not assessed | No blockers found; see [project-reports/googletest.md](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/googletest.md) |
| QEMU | Test emulator; RISC-V system emulators enabled via QEMU_TARGETS | Data not available: no riscv64 host build of QEMU was checked. qemu-native 11.1.3 is the in-tree version | Data not available | Data not available | Not assessed |
| U-Boot | Bootloader; also builds the AST2700 riscv32 Ibex SPL | In-tree u-boot_2026.10.bb carries riscv ISA config fragments; OpenBMC's U-Boot fork has a qemu-riscv64 defconfig inherited from upstream ([history](https://grok.openbmc.org/history/openbmc/u-boot/configs/qemu-riscv64_defconfig)) | Data not available | Data not available | Not assessed |
| BitBake | Build tool | Data not available: a Python tool, no riscv64 build check was run | Data not available | Data not available | Not assessed |
| sdbusplus | C++ D-Bus bindings, OpenBMC-owned | No Ubuntu package found (libsdbus-c++-dev not found); built from source in Yocto | Not assessed | Not assessed | 0 riscv64 issues in openbmc/sdbusplus |
| CLI11 | CLI parsing (optional) | Built in Ubuntu (libcli11-dev 2.6.1+ds-1) | Not assessed | Not assessed | No blockers found |

Additional indirect and related components found: zstd (libzstd-dev 1.5.7+dfsg-3 built in Ubuntu; riscv64 ptest problems listed in OE-core ptest-packagelists.inc); cJSON (libcjson-dev 1.7.19-2, not confirmed as an OpenBMC dependency); phosphor-dbus-interfaces, bmcweb and libpldm (OpenBMC-owned, 0 riscv64 issues each; libpldm-dev and libmctp-dev not found in Ubuntu); opensbi (in-tree opensbi_1.9.bb).

Deep-dive: the dependencies are crypto (OpenSSL), compression (zlib, zstd), HTTP/2 (nghttp2), JSON and the C++ base (Boost). The tree has no JIT, SIMD or standalone allocator dependency. OE-core ptest limitations for riscv64 (python3-numpy, glib-2.0, zstd and others) are build-framework test issues, not OpenBMC blockers. The third-party library surface is therefore available on riscv64; the missing piece is a riscv64 BMC target.

## 11. Known Bugs and Active Issues

No riscv64 issues or PRs were found in openbmc/openbmc (see the verification caveat in Section 2). No riscv64-specific issues were found in openbmc/bmcweb, sdbusplus, phosphor-dbus-interfaces or libpldm (each 0). Gerrit was not checked.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| None found | No open RISC-V correctness or performance bugs | n/a | n/a | Counts not verified [NEEDS VERIFICATION] |

Correctness bugs: none found. Benchmark data: none found.

Other items: ast2700 `bootmcu-spl` provider has no recipe in the tree (see Section 4). OE-core lists riscv64 ptest failures (Section 5).

## 12. Objections and Upstream Blockers

- Stated objections: none found. The 2022 mailing-list thread replies are not verified.
- Technical blockers: no riscv64 BMC SoC machine configuration, no riscv64 CI, no build documentation, and no validation that obmc-phosphor-image builds for qemuriscv64.
- Organizational blockers: community-membership.md says a Platform Maintainer with access to a physical platform (roughly quarterly testing) may be a precondition to accepting a new platform. A riscv64 BMC would need a sponsor and hardware.
- Hardware: OpenBMC targets ARM-based BMC SoCs. Only the AST2700 boot MCU is RISC-V (riscv32). A riscv64 BMC SoC is not identified in any source.
- Acceptance probability: Data not available. No source states a position on new CPU architectures.

## 13. Readiness Assessment

- **Color:** orange (no-upstream-ci (no riscv64 CI, no distro package, no release; not downstream-only since nothing ships))
- **Release provider:** none

Justification: OpenBMC is a Yocto firmware distribution that builds compiled code. The repo has no [.github/workflows](https://github.com/openbmc/openbmc/tree/master/.github) and no GitLab, Jenkins or Cirrus file in-tree, so there is no riscv64 CI. The only riscv64 CI line is in the vendored upstream-layers/meta-security/.gitlab-ci.yml, which is not OpenBMC CI. No riscv64 artifact exists: the PyPI "openbmc" package is an unrelated 2016 sdist, Ubuntu resolute riscv64 has no openbmc package, and GitHub release assets are not verified. Orange rather than grey or red because there is no evidence the port is broken or inapplicable. The only first-party RISC-V content is the riscv32 AST2700 boot MCU config and the QEMU_TARGETS line ([phosphor-base.inc](https://github.com/openbmc/openbmc/blob/master/meta-phosphor/conf/distro/include/phosphor-base.inc), commit [c8bfc633ac](https://github.com/openbmc/openbmc/commit/c8bfc633ac)). The core third-party libraries (Boost, OpenSSL, zlib, nghttp2 and others) are published for riscv64 in Ubuntu 26.04.

Caveats: Not verified: the zero issue and PR counts and the release assets. [NEEDS VERIFICATION] OpenBMC's real CI (Jenkins and Gerrit) was not checked. Confidence is medium. report_date and verified_date are none and as_of is 2026-12-04.

Pending work that could change the grade:
- No riscv64 PRs or issues were found (not independently verified). [NEEDS VERIFICATION]
- RISE has no upstream OpenBMC work. [riseproject-dev/developer-cloud](https://github.com/riseproject-dev/developer-cloud) has a planning doc (docs/phase-2-openbmc-production/openbmc-riscv-bmc-plan.md) and says OpenBMC feasibility on RISC-V boards is TBD at the start of Macro Phase 2. The file's full contents are not verified. [NEEDS VERIFICATION]
- The Oct 2022 mailing-list thread "RISC-V Support in OpenBMC" replies are not verified. [NEEDS VERIFICATION]
- The AST2700 riscv32 boot MCU path is possibly incomplete in-tree (no bootmcu-spl recipe found).
- A riscv64 job in Jenkins or Gerrit CI, or a riscv64 BMC target, would change the grade.

## 14. Investment Analysis

RISE status: no RISE blog post, repo, runner usage or funded work on OpenBMC was found. The RISE feed (10 items, 2026-07-27 to 2026-11-23) has no OpenBMC mention, and OpenBMC is not a RISE member or project. The only item is the planned, unfunded feasibility assessment for the RISE board farm (OSU OSL) in Macro Phase 2; its Server Track requires an on-board BMC, "preferably OpenBMC". Effort figures below are estimates with no source basis; treat them as [NEEDS VERIFICATION].

### 14.1 Functional Enablement

Establish whether `qemuriscv64` builds `obmc-phosphor-image` and boots; fix recipe failures; decide the target (riscv64 BMC SoC vs. riscv64 host QEMU only). Upstreaming needs a Platform Maintainer with physical hardware. No riscv64 BMC SoC is identified in the sources.

### 14.2 Performance Optimization

Not applicable now. OpenBMC has no first-party SIMD or assembly. Performance work would sit in dependencies (OpenSSL, zlib), tracked in their own reports. No benchmarks exist.

### 14.3 CI/CD Infrastructure

Add a riscv64 QEMU build job to OpenBMC's Jenkins/Gerrit CI (not reviewed) or to GitHub Actions on RISE runners. This requires coordination with OpenBMC CI owners.

### 14.4 Ecosystem Enablement

Third-party libraries are already in Ubuntu 26.04 riscv64. Remaining work is OpenBMC-owned components (sdbusplus, bmcweb, phosphor-dbus-interfaces, libpldm, libmctp), which build from source in Yocto, and the AST2700 bootmcu-spl recipe question.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Build and boot obmc-phosphor-image on qemuriscv64; triage failures | 4-8 [NEEDS VERIFICATION] | RISE / OpenBMC contributor | High |
| Functional | Assess feasibility of a riscv64 BMC target on RISE board-farm hardware (Macro Phase 2) | 4-6 [NEEDS VERIFICATION] | RISE | Medium |
| CI/CD | riscv64 QEMU build job in OpenBMC CI | 2-4 [NEEDS VERIFICATION] | RISE with OpenBMC CI owners | Medium |
| Ecosystem | Verify OpenBMC-owned components cross-build for riscv64 | 2-4 [NEEDS VERIFICATION] | RISE | Medium |
| Functional | Locate or confirm bootmcu-spl recipe for AST2700 | 1 [NEEDS VERIFICATION] | OpenBMC / ASPEED | Low |

## 15. References

- [openbmc/openbmc repository](https://github.com/openbmc/openbmc)
- [OpenBMC homepage](https://www.openbmc.org/)
- [openbmc/docs community-membership.md](https://github.com/openbmc/docs/blob/master/community-membership.md)
- [phosphor-base.inc](https://github.com/openbmc/openbmc/blob/master/meta-phosphor/conf/distro/include/phosphor-base.inc)
- [Commit c8bfc633ac, Add RISC-V QEMU targets](https://github.com/openbmc/openbmc/commit/c8bfc633ac)
- [Commit 1ceb15e419, meta-aspeed: Add ast2700 A1 support](https://github.com/openbmc/openbmc/commit/1ceb15e419)
- [openbmc/openbmc .github directory](https://github.com/openbmc/openbmc/tree/master/.github)
- [openbmc/bmcweb](https://github.com/openbmc/bmcweb)
- [Mailing list: RISC-V Support in OpenBMC (Oct 2022)](https://lists.ozlabs.org/pipermail/openbmc/2022-October/032319.html)
- [OpenBMC U-Boot qemu-riscv64_defconfig history](https://grok.openbmc.org/history/openbmc/u-boot/configs/qemu-riscv64_defconfig)
- [PyPI openbmc package JSON](https://pypi.org/pypi/openbmc/json)
- [Ubuntu ports riscv64 package indexes (resolute)](https://ports.ubuntu.com/ubuntu-ports/dists/resolute/universe/binary-riscv64/)
- [RISE wheel builder index for openbmc](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/openbmc/)
- [Arch Linux RISC-V status](https://archriscv.felixc.at/.status/status.htm)
- [RISE members](https://riseproject.dev/members/)
- [RISE home page](https://riseproject.dev)
- [RISE feed](https://riseproject.dev/feed/)
- [riseproject-dev/developer-cloud](https://github.com/riseproject-dev/developer-cloud)
- [sw-ecosystem project reports: boost](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/boost.md), [openssl](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/openssl.md), [zlib](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/zlib.md), [nghttp2](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/nghttp2.md), [googletest](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/googletest.md)
