---
title: mcuboot
parent: Project Reports
color: yellow
dependencies:
  - name: Mbed TLS
    relation: runtime-dependency
    criticality: critical
  - name: TinyCrypt
    relation: runtime-dependency
    criticality: optional
  - name: ring
    relation: test-dependency
    criticality: optional
  - name: cryptography
    relation: runtime-dependency
    criticality: critical
  - name: Rust
    relation: build-dependency
    criticality: optional
  - name: Zephyr RTOS
    relation: runtime-dependency
    criticality: optional
  - name: cbor2
    relation: runtime-dependency
    criticality: optional
  - name: intelhex
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="mcuboot" %}

# mcuboot

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** yellow (build-only-ci)<br/>
**Scope:** RISC-V (riscv64/linux) support status for mcuboot<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

mcuboot is a secure bootloader for 32-bit microcontrollers, written in C, with a Rust simulator (`sim/`) and a Python signing tool (imgtool). It is not a Linux-class userspace program, so a "riscv64/linux" target does not apply in the usual sense. Repository: [mcu-tools/mcuboot](https://github.com/mcu-tools/mcuboot). Homepage: [mcuboot.com](https://www.mcuboot.com/), which 301-redirects to [trustedfirmware.org/projects/mcuboot](https://www.trustedfirmware.org/projects/mcuboot/index.html). License: Apache-2.0 (LICENSE file in the repository).

Supported operating systems and SoC families per the README: Zephyr, Mynewt, NuttX, RIOT, Mbed OS, Espressif, Cypress/Infineon, ThreadX. The README never mentions riscv or riscv64. The working tree is at version 2.6.0-dev (README). The newest tags in the repository are v2.5.0, v2.5.0-rc2, v2.5.0-rc1 and v2.4.0-rc1. A secondary source gives the latest release as 2.5.2, which does not appear in the tag list, so this is a discrepancy [NEEDS VERIFICATION]. imgtool 2.5.2 is on PyPI (see Section 8).

Governance: the project is listed under "Other Trusted Firmware Projects" on the Trusted Firmware site (Linaro-hosted). The page names no governance model, sponsors, tier, or RISC-V content. The membership tier is not stated. Ownership is expressed through CODEOWNERS at the repository root:

- Default owner: @d3zd3z (David Brown, Linaro).
- boot/boot_serial, boot/zcbor, boot/zephyr, zephyr/: @nordicjm (Jamie McCrae, Nordic) and @de-nordic (Dominik Ermel, Nordic).
- boot/bootutil: @davidvincze (David Vincze, Arm).
- boot/espressif: @almir-okato (Almir Okato, Espressif).
- boot/mynewt: @kasjer, @sjanc (Szymon Janc, Codecoup).
- boot/cypress: @romanjoe (Infineon/Cypress, company inferred) [NEEDS VERIFICATION].
- boot/nuttx: @michallenc (company not verified).

Top contributors by commits since 2024-01-01: Jamie McCrae (Nordic) 282, Dominik Ermel (Nordic) 123, David Brown (Linaro) 113, Thomas Altenbach (Legrand) 41, Almir Okato (Espressif) 37, Tomasz Chyrowicz (Nordic) 25, Andrej Butok (NXP) 22. Nordic dominates.

Community stance on new ports: no tier policy file exists (no PLATFORMS.md or SUPPORT.md). Ports live in per-RTOS or per-vendor directories, each with a docs/readme-*.md, plus docs/PORTING.md and docs/SubmittingPatches.md. PORTING.md was not read in full. That new ports are welcomed when a vendor owner appears in CODEOWNERS is an inference, not a quoted policy [NEEDS VERIFICATION].

RISE: mcuboot/mcu-tools is not a RISE member or project. The [RISE members page](https://riseproject.dev/members/) lists Premier members Alibaba Damo, Google, MediaTek, NVIDIA, Qualcomm, Red Hat, SiFive, Tenstorrent and General members Akeana, Andes, Beijing ESWIN, BOSC, Canonical, Douyin Vision, ISCAS, Microchip, NextSilicon, Quintauris, SpacemiT, ZTE. Linaro, Nordic, Arm, Espressif and Zephyr are not listed.

## 2. Port History and Upstreaming Timeline

There is no riscv64 port. RISC-V appears only as 32-bit targets through the Zephyr port and the Espressif port. Data not available: issue and PR bodies and comments, so the timeline rests on git history and PR metadata. PR-to-commit mapping for some PRs is by title match [NEEDS VERIFICATION].

| Date | Event | Source |
|---|---|---|
| 2021-08-06 | Commit 712fdb5a, Almir Okato (Espressif): "espressif: Add ESP32-C3 initial basic support". Earliest RISC-V hardware support in tree, by path. | git history (clone) |
| 2026-03-12 | Commits 2750a58c and 9eac8cb5 (Jamie McCrae, Nordic): remove invalid RISC-V copy-to-RAM code, add release note. | [PR #2652](https://github.com/mcu-tools/mcuboot/pull/2652) |
| 2026-03-17 | PR #2652 merged. First release v2.4.0-rc1. Tested on the nRF54L15 FLPR core. | [PR #2652](https://github.com/mcu-tools/mcuboot/pull/2652) |
| 2026-03-18 | PR #2662 merged: Espressif do_boot split from the Xtensa path (commit e9c87d96, Sylvio Alves, Espressif). First release v2.4.0-rc1. | [PR #2662](https://github.com/mcu-tools/mcuboot/pull/2662) |
| 2026-08-13 | PR #2809 merged: esp32c61 and esp32s31 Zephyr SoC configs. First release v2.5.0-rc1. Body not read. | [PR #2809](https://github.com/mcu-tools/mcuboot/pull/2809) |
| 2026-10-05 | PR #2878 merged: fence.i before RAM-load jump (commit ba2099fa, Arkadiusz Grzelka). Adds boot/zephyr/arch/riscv.c. First release v2.5.0-rc2. | [PR #2878](https://github.com/mcu-tools/mcuboot/pull/2878) |
| 2026-10-07 | PR #2877 merged: fih_panic_loop() build fix on RISC-V (commit 85856abd, Grzelka). First release v2.5.0-rc2. | [PR #2877](https://github.com/mcu-tools/mcuboot/pull/2877) |

The exact commit that introduced RISC-V support to the Zephyr port is not determined from the available history. Commit messages and diffs name only generic RISC-V, the Titanium Ti60 (build-tested) and the nRF54L15 FLPR (tested), all 32-bit.

Is it fully upstream? Yes for what exists: all RISC-V code is in the main branch. There is no riscv64 work to upstream. The earliest commit with "riscv" in its message is 2026-03-12, so RISC-V work is recent and sparse.

## 3. Upstream Support Tier

Formal tier policy: none. No PLATFORMS.md, SUPPORT.md or docs/platforms/ exists. MAINTAINERS and OWNERS files do not exist; CODEOWNERS does.

Evidence: no riscv64 CI (Section 7), no riscv64 release binaries found (Section 8), no riscv64 code (Section 4). The 12 workflows in .github/workflows contain no riscv reference.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Role | Host only (simulator, imgtool, CI) | Zephyr arm64 do_boot (arch/arm64.c, 110 lines) | No target |
| CI | ubuntu-latest and ubuntu-24.04 runners | Arm QEMU fault-injection tests (qemu-system-arm, TF-M) | None |
| Release binaries | None found | None found | None found |
| Official tier | Not defined | Not defined | Not defined |

Note that the Arm 32-bit port (arch/arm.c, 243 lines) is the mainstream MCU target; the qemu-system-arm job is for 32-bit Arm, not arm64.

## 4. Technical Architecture and RISC-V-Specific Subsystems

mcuboot has no per-ISA layer of hand-tuned assembly, intrinsics, JIT or SIMD. The only architecture-specific code is the jump-to-image hook per Zephyr arch plus a fault-injection panic loop. Crypto backends (Mbed TLS, TinyCrypt) are scalar C in this repository; the vendored ext/ trees were not audited line by line [NEEDS VERIFICATION].

RISC-V-specific files (complete list per grep of the tree at e710785b):

- boot/zephyr/arch/riscv.c (53 lines): do_boot() computes the entry point (RAM-load address, or flash base plus image offset plus header size), runs inline `fence.i` only if MCUBOOT_RAM_LOAD and CONFIG_RISCV_ISA_EXT_ZIFENCEI are set, calls irq_lock(), and jumps. XLEN-agnostic C; no TODO or stub markers. Selected by `elseif(CONFIG_RISCV)` in boot/zephyr/CMakeLists.txt lines 80-81.
- boot/bootutil/src/fault_injection_hardening.c line 61: `#if defined(__riscv)` selects `j` instead of `b` for the nine-instruction fih_panic_loop inline asm.
- boot/espressif/CMakeLists.txt lines 38-49: MCUBOOT_ARCH="riscv" for esp32c2, c3, c5, c6, c61, p4, h2 and `add_definitions(-D__riscv)`.
- boot/espressif/hal/CMakeLists.txt: build wiring for the riscv include dir and rv_utils.c from the external Espressif HAL.
- boot/espressif/tools/toolchain-esp32{c2,c3,c5,c6,c61,h2,p4}.cmake: riscv32-esp-elf-gcc with these -march values: c2/c3 rv32imc_zicsr_zifencei; c5/c6/c61/h2 rv32imac_zicsr_zifencei_zaamo_zalrsc; p4 rv32imafc_zicsr_zifencei_zaamo_zalrsc_zba_zbb_zbs_zcb_zcmp_zcmt_xesploop_xespv with -mabi=ilp32f.
- boot/espressif/hal/include/esp32*/sdkconfig.h and port/esp32p4/ld/bootloader.ld: generated config and linker script.

Searches for riscv64, rv64, RV64, rvv and vfloat32m1_t returned zero hits. There is no arch/riscv/ directory. The only .S files are Cypress PSoC6 Arm startup files.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Boot hand-off (do_boot) | Not applicable (no x86 file in boot/zephyr/arch) | Implemented (arm64.c) | Missing (no RV64 target); rv32 via Zephyr: scalar C plus guarded fence.i |
| FIH panic loop | Inline asm "b" | Inline asm "b" | Inline asm "j" (rv32 and any `__riscv`) |
| Crypto and hash | Scalar C | Scalar C | Scalar C |
| SIMD or vector | Missing | Missing | Missing; the p4 xespv extension is a toolchain flag only |
| JIT | None | None | None |

ISA extensions touched: Zicsr, Zifencei, M, A (Zaamo/Zalrsc), C, F (p4 only), Zba/Zbb/Zbs/Zc* (p4 toolchain flags only), Espressif custom xesploop and xespv (p4).

## 5. Build System, Cross-Compilation, and Toolchain

There is no top-level CMakeLists.txt, BUILDING.md, INSTALL, docs/building.md, docs/cross-compilation.md, cmake/ directory, Dockerfile.riscv64, or QEMU-riscv usage. The only Dockerfile is Arm-only: ci/fih_test_docker/docker-build/Dockerfile (ubuntu:plucky, qemu-system-arm, gcc-arm-none-eabi). grep for riscv64 across the tree returns zero files.

Espressif RISC-V build (docs/readme-espressif.md, from boot/espressif):

```
cmake -DCMAKE_TOOLCHAIN_FILE=tools/toolchain-<TARGET>.cmake -DMCUBOOT_TARGET=<TARGET> -DESP_HAL_PATH=<ESP_HAL_PATH> -DMCUBOOT_FLASH_PORT=<PORT> -B build -GNinja
ninja -C build/
```

TARGET is one of esp32c2, c3, c5, c6, c61, h2, p4 (RISC-V) or esp32, s2, s3 (Xtensa). The doc states ESP-IDF v6.0.0 is compatible; ci/espressif_install.sh clones esp-idf branch v6.0. Compiler is riscv32-esp-elf-gcc (bare metal rv32). No minimum GCC or Clang version is stated for RISC-V. The -march strings with zicsr/zifencei suggest a recent binutils, which is an inference [NEEDS VERIFICATION].

Zephyr RISC-V builds are driven by Zephyr board and CONFIG_RISCV settings with the Zephyr SDK; docs/readme-zephyr.md has no riscv or qemu hits. PR #2877 states that without the fix the bootloader did not build on RISC-V with CONFIG_BOOT_FIH_PROFILE_LOW, MEDIUM or HIGH because `b` is an Arm mnemonic (fixed in v2.5.0-rc2).

Host-side (the only parts that could run on riscv64 Linux): the Rust simulator (`git submodule update --init --recursive`, then `cd sim && cargo test`, optionally `--features sig-rsa`), and imgtool. Whether the simulator builds on riscv64 is untested. It pins ring 0.16.x (see Section 9).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Bootloader target (MCU firmware) | N/A | Zephyr arm64 hook | No RV64 target |
| 32-bit RISC-V MCU targets | N/A | N/A | Supported via Zephyr and Espressif (rv32) |
| imgtool (host signing tool) | Works | Works | Pure-Python wheel, arch-independent [NEEDS VERIFICATION on runtime deps] |
| Rust simulator | CI runs it | Not verified | Untested |

Functional gaps: no riscv64 bootloader target exists. mcuboot is firmware for 32-bit MCUs, so a riscv64 gap in this sense is by design rather than a missing port.

Performance: no benchmark data exists. The only "benchmark" hit in docs is a note that a benchmark framework was added to Zephyr (docs/release-notes.md line 1260). Data not available: mcuboot riscv64 benchmarks.

Security hardening: fault-injection hardening (FIH) profiles are supported on RISC-V after PR #2877. That fix was build-tested only, not run on hardware (commit message). PR #2878 (fence.i) was build-tested for titanium_ti60_f225 with CONFIG_BOOT_RAM_LOAD; the stale-cache hazard was not reproduced and nothing was tested on silicon (commit message).

NaN and floating-point semantics: nothing in the repository ties NaN or floating point to RISC-V. Data not available: GitHub issues mentioning NaN or floating point on RISC-V.

## 7. CI/CD Infrastructure

No riscv64 CI exists. All 12 workflows in .github/workflows (espressif.yaml, fih_docker_build.yaml, fih_tests.yaml, imgtool.yaml, issue.yml, issue_closed.yml, mynewt.yaml, ruff.yaml, signed_check.yaml, sim.yaml, stale_issue.yml, zephyr_build.yaml) were searched case-insensitively for riscv, risc-v, rv64 and riscv64 with zero matches. .gitlab-ci.yml, Jenkinsfile and .cirrus.yml do not exist; .travis.yml-disabled has no match. Every runner is ubuntu-latest or ubuntu-24.04 (x86_64); zephyr_build.yaml also uses container zephyrprojectrtos/ci-base:v0.29.0. There is no RISE runner, no self-hosted runner, no QEMU or buildx multi-arch setup. QEMU appears only as qemu-system-arm in ci/fih_test_docker.

RISC-V-adjacent CI: [espressif.yaml](https://github.com/mcu-tools/mcuboot/blob/main/.github/workflows/espressif.yaml) runs on push and pull_request and builds the matrix esp32, s2, s3, c2, c3, c5, c6, c61, h2, p4 on x86 runners via ci/espressif_install.sh and ci/espressif_run.sh. C2, C3, C5, C6, C61, H2 and P4 are 32-bit RISC-V; this is cross-compilation only, with no test execution. [zephyr_build.yaml](https://github.com/mcu-tools/mcuboot/blob/main/.github/workflows/zephyr_build.yaml) runs twister (`--integration`) on push, pull_request, a daily cron and workflow_dispatch. Whether twister builds any RISC-V board is unverified.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Native runner | ubuntu-latest, ubuntu-24.04 | None | None |
| Emulated runner | N/A | qemu-system-arm (32-bit Arm FIH tests) | None |
| Build-only cross CI | Yes | Not verified | rv32 ESP32 targets only (not riscv64) |
| Test execution | sim.yaml and others | FIH tests | None |
| RISE runners | No | No | No |

## 8. Distribution and Release Status

No riscv64 artifact was found on any channel checked:

- PyPI: [pypi.org/pypi/mcuboot/json](https://pypi.org/pypi/mcuboot/json) returns 404 and the simple index also returns 404. No project named mcuboot exists. The related project imgtool (latest 2.5.2) ships py3-none-any wheels and sdists; no riscv64-tagged wheel, and none is needed for a pure-Python wheel.
- RISE GitLab PyPI index: [mcuboot package URL](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/mcuboot/) returned 404. The [RISE wheel builder list](https://riseproject.gitlab.io/python/wheel_builder/) does not include mcuboot.
- Ubuntu 26.04 (resolute): the packages.ubuntu.com name search page rendered without result entries; the Launchpad API query for source_name=mcuboot returned total_size 0 across the primary archive. No explicit "no matches" message was read [NEEDS VERIFICATION].
- Debian: sources.debian.org/api/src/mcuboot/ returned 404; the packages.debian.org search page was inconclusive.
- Arch Linux RISC-V (archriscv.felixc.at): the search results are not server-rendered, so the check is inconclusive.
- GitHub release assets: not verified.

What a user must do: build from source, using the Zephyr or Espressif toolchains for rv32 MCU targets (Section 5), and install imgtool from PyPI for signing. There is no riscv64 Linux bootloader binary to obtain.

## 9. Dependencies

Data not available: dependency-graph data and live distro package status. Build, test and release status is therefore "unknown" unless a source is named.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| Mbed TLS | Crypto backend (RSA, ECDSA, AES, SHA); submodules ext/mbedtls-3.6.0 and ext/mbedtls-4.1.0 (critical) | Unknown; portable C | Unknown | Unknown | Open issue [#9003](https://github.com/Mbed-TLS/mbedtls/issues/9003) "Issue Building MbedTLS 3.6.0 on Fedora"; not confirmed riscv64-specific |
| TinyCrypt | Crypto backend (ECC, AES, SHA); vendored ext/tinycrypt (optional) | Unknown; plain vendored C | Unknown | N/A (vendored) | 0 riscv64 issues in search |
| ring | Rust crypto crate used by the simulator, pinned `ring = "0.16.11"` in sim/Cargo.toml (test-dependency, optional) | Unknown for 0.16.x | Unknown | Unknown | Upstream briansmith/ring riscv64 issues closed: #2520 (2025-04-28), #2022 (2024-05-06), #2148 (2024-09-30), #1182 (2024-04-29). Bodies not read; which version added riscv64 not verified |
| cryptography | Python crypto used by imgtool, `cryptography>=40.0.0` in scripts/requirements.txt (critical); has a Rust build dependency | Unknown | Unknown | pyca/cryptography [#14460](https://github.com/pyca/cryptography/issues/14460) "Add riscv64 (linux_riscv64) wheel to PyPI releases" is closed; not read, wheel availability unconfirmed | Older closed issues: #8640 (OOM, 2023-06-29), #5771 (Rust dependency, 2021-09-20). PyPI latest listed as 51.0.1 [NEEDS VERIFICATION] |
| Rust | Build toolchain for the simulator (stable, edition 2021) (optional) | Not verified | Not verified | Not verified | Not verified |
| Zephyr RTOS | Target RTOS for boot/zephyr; not a host build dependency (optional) | rv32 via CONFIG_RISCV | Whether twister covers a RISC-V board is unverified | N/A | Not verified |
| cbor2 | Python CBOR for imgtool (optional) | Unknown; optional C extension | Unknown | Unknown | Not searched |
| intelhex | Python Intel HEX support for imgtool (optional) | Unknown; pure Python | Unknown | Unknown | Not searched |

Other Python dependencies in scripts/requirements.txt: click, setuptools, pyyaml, pytest, jinja2, jsonschema, tomli. Other Rust crates in sim/Cargo.toml: byteorder, libc, rand, docopt, serde, log, env_logger, untrusted, pem, cipher 0.3, aes 0.7.4, base64, typenum. aes 0.7 has a software fallback and should work on riscv64, which was not tested [NEEDS VERIFICATION]. Vendored C: ext/fiat (fiat-crypto) and ext/nrf (nRF Oberon) are not verified. go.mod has no dependencies.

Deep-dive on the crypto-bearing dependencies: the critical risk for host-side use is the simulator's ring 0.16 pin, which likely predates upstream ring riscv64 support. This is an inference from the closed ring issues and needs verification by building the sim crate on riscv64 or reading ring #2520. On-target firmware builds use Mbed TLS or TinyCrypt as scalar C and carry no RISC-V-specific code in this repository.

## 11. Known Bugs and Active Issues

Data not available: issue and PR bodies. Open-bug status for RISC-V is unknown rather than none. Match counts: issues "riscv" 1, "riscv64" 0, "risc-v" 0; PRs "riscv" 4, "riscv64" 0, "risc-v" 7.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#1866](https://github.com/mcu-tools/mcuboot/issues/1866) | ESP32C3: boot_request_upgrade() does not work when flash encryption is enabled | Closed | Not RISC-V specific | Matched only because ESP32-C3 is RISC-V; body not read |
| [#2799](https://github.com/mcu-tools/mcuboot/pull/2799) | Separate fih | Open per search data | Unknown | Incidental "risc-v" text match; not verified; no commit with this title on main |
| [#2878](https://github.com/mcu-tools/mcuboot/pull/2878) | Execute fence.i before RAM load jump | Merged 2026-10-05 | Correctness | Stale instruction-cache hazard; not reproduced, not tested on silicon |
| [#2877](https://github.com/mcu-tools/mcuboot/pull/2877) | fix fih_panic_loop() build on RISC-V | Merged 2026-10-07 | Build break | FIH profiles LOW, MEDIUM, HIGH failed to assemble |
| [#2652](https://github.com/mcu-tools/mcuboot/pull/2652) | Remove invalid RISCV copying swap image to RAM code | Merged 2026-03-17 | Correctness | Swap-mode RISC-V targets wrongly copied the image to RAM |
| [#2662](https://github.com/mcu-tools/mcuboot/pull/2662) | separate Espressif do_boot from Xtensa path | Merged 2026-03-18 | Correctness | Espressif RISC-V SoCs fell through to the wrong do_boot |

Correctness bugs: #2652 and #2662 (wrong boot path) and #2878 (stale-code hazard) are correctness fixes, all in 2026. Other incidental matches (#2161, #1026, #856) are not RISC-V work; #856 is an Arm ISB barrier PR. Data not available: open RISC-V bugs, because only one closed issue matches and issue bodies are not available.

## 12. Objections and Upstream Blockers

No stated objections: there is no riscv64 issue, PR or tracking issue (GitHub has 0 matches, and no public mention of mcuboot riscv64 was found). Technical blockers: none upstream for a riscv64 bootloader target because the project is MCU-focused; the host simulator depends on ring 0.16 whose riscv64 status is unverified. Organizational blockers: no RISE involvement; the maintainers are Nordic, Linaro, Arm and Espressif, none of which are RISE members. Acceptance probability for riscv64 Linux-class work: not assessable from the evidence, since no such proposal exists. The community accepts rv32 RISC-V fixes from outside vendors (the 2026 commits by Nordic, Espressif and an external contributor) [NEEDS VERIFICATION on affiliation of Arkadiusz Grzelka].

## 13. Readiness Assessment

- **Color:** yellow (build-only-ci)
- **Release provider:** none

mcuboot is a C bootloader for 32-bit MCUs, so there is no riscv64 (Linux-class) target, CI, package or release. Upstream CI cross-builds its rv32 RISC-V targets (ESP32-C2/C3/C5/C6/C61/H2/P4) in [espressif.yaml](https://github.com/mcu-tools/mcuboot/blob/main/.github/workflows/espressif.yaml) on x86 runners with no test execution. Zephyr RISC-V code in [boot/zephyr/arch/riscv.c](https://github.com/mcu-tools/mcuboot/blob/main/boot/zephyr/arch/riscv.c) was fixed in 2026 ([#2878](https://github.com/mcu-tools/mcuboot/pull/2878), [#2877](https://github.com/mcu-tools/mcuboot/pull/2877), [#2652](https://github.com/mcu-tools/mcuboot/pull/2652)). This is a build-only grade (rv32, not riscv64); confidence is medium. Files were read from a shallow clone at e710785b.

Pending work that could change the grade: there is no open riscv64 issue or PR and no tracking issue. There is no RISE involvement: RISE members, blog, repos and wheel builder show no mcuboot work, though the full blog index is not verified. Unchecked and able to change the grade: GitHub release assets, whether Zephyr twister covers a RISC-V board, and whether the simulator (Rust, ring 0.16 pin) builds on riscv64. imgtool is a pure-Python py3-none-any wheel and is arch-independent, but the bootloader decides this grade.

## 14. Investment Analysis

RISE has done nothing for mcuboot: no blog posts, repos, wheel-builder entry or funded work found (the full blog index is not verified). The RISE introduction material describes generic reward tiers (for example EUR 500 for minimal riscv64 CI porting) and names no mcuboot award. Effort figures below are estimates, not sourced from upstream data.

### 14.1 Functional Enablement

mcuboot has no riscv64 Linux target and a bootloader for rv32 MCUs is the intended scope. The functional question for riscv64 is limited to the host tools: verify imgtool and its dependencies (cryptography, cbor2, intelhex) install on riscv64, and verify the simulator builds. Zephyr RISC-V coverage on rv64 boards is untested and has no stated demand.

### 14.2 Performance Optimization

No SIMD, vector or assembly paths exist for any ISA, and no benchmarks exist. No performance work is warranted.

### 14.3 CI/CD Infrastructure

Adding a native riscv64 job for sim.yaml and imgtool.yaml would cover the host-side tools. Adding a QEMU or board-based test for the Zephyr RISC-V path would convert the yellow build-only status into tested coverage; the 2026 fixes were build-tested only.

### 14.4 Ecosystem Enablement

No dependent package ecosystem. Dependency checks (ring 0.16 pin, cryptography wheel) are the only enablement items.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Verify imgtool install and tests on riscv64 (cryptography, cbor2, intelhex wheels) | 1 | RISE or integrator | Medium |
| Functional | Build and run the Rust simulator on riscv64; bump ring if 0.16 fails | 2 | RISE or integrator | Medium |
| CI/CD | Add riscv64 runner job for sim.yaml and imgtool.yaml upstream | 1 | Integrator with mcuboot maintainers | Low |
| CI/CD | Add test-executing (QEMU or board) job for the Zephyr RISC-V path | 3 | Nordic or integrator | Low |
| Functional | Confirm whether Zephyr twister builds any RISC-V board | 0.5 | Integrator | Low |

## 15. References

- [mcu-tools/mcuboot repository](https://github.com/mcu-tools/mcuboot)
- [MCUboot homepage](https://www.mcuboot.com/)
- [Trusted Firmware MCUboot project page](https://www.trustedfirmware.org/projects/mcuboot/index.html)
- [espressif.yaml workflow](https://github.com/mcu-tools/mcuboot/blob/main/.github/workflows/espressif.yaml)
- [zephyr_build.yaml workflow](https://github.com/mcu-tools/mcuboot/blob/main/.github/workflows/zephyr_build.yaml)
- [boot/zephyr/arch/riscv.c](https://github.com/mcu-tools/mcuboot/blob/main/boot/zephyr/arch/riscv.c)
- [PR #2878](https://github.com/mcu-tools/mcuboot/pull/2878)
- [PR #2877](https://github.com/mcu-tools/mcuboot/pull/2877)
- [PR #2652](https://github.com/mcu-tools/mcuboot/pull/2652)
- [PR #2662](https://github.com/mcu-tools/mcuboot/pull/2662)
- [PR #2809](https://github.com/mcu-tools/mcuboot/pull/2809)
- [PR #2799](https://github.com/mcu-tools/mcuboot/pull/2799)
- [Issue #1866](https://github.com/mcu-tools/mcuboot/issues/1866)
- [Commit ba2099fa7d](https://github.com/mcu-tools/mcuboot/commit/ba2099fa7da41c0f9bfbb8270278da41297121cd)
- [Commit 2750a58c21](https://github.com/mcu-tools/mcuboot/commit/2750a58c21e794108c48e50c9954174a02238934)
- [Commit 9eac8cb5f4](https://github.com/mcu-tools/mcuboot/commit/9eac8cb5f4fedb3500986c5877277ef80606c4b0)
- [Mbed TLS issue #9003](https://github.com/Mbed-TLS/mbedtls/issues/9003)
- [pyca/cryptography issue #14460](https://github.com/pyca/cryptography/issues/14460)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog](https://riseproject.dev/blog)
- [RISE wheel builder index](https://riseproject.gitlab.io/python/wheel_builder/)
- [RISE GitLab PyPI index for mcuboot](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/mcuboot/)
- [PyPI mcuboot JSON (404)](https://pypi.org/pypi/mcuboot/json)
