---
title: ACPICA
parent: Project Reports
color: orange
dependencies:
  - name: bison
    relation: build-dependency
    criticality: critical
  - name: Flex
    relation: build-dependency
    criticality: critical
  - name: glibc
    relation: runtime-dependency
    criticality: critical
---

{% include dependency-graph.html slug="dependencies" subset="acpica" %}

# ACPICA

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for ACPICA<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

ACPICA is the reference implementation of the ACPI Component Architecture: an OS-independent, ANSI C ACPI subsystem (AML interpreter, table management, namespace) plus userspace tools (iasl compiler/disassembler, acpidump, acpiexec, acpihelp, acpisrc, acpixtract, acpibin). It is the upstream of the Linux kernel's drivers/acpi/acpica. Repository: [acpica/acpica](https://github.com/acpica/acpica); homepage [acpica.org](https://acpica.org/) redirects to open-acpica.github.io. CONTRIBUTING.md names https://github.com/open-acpica/acpica as canonical; acpica/acpica resolves to the same clone.

Governance: no foundation, no MAINTAINERS/OWNERS/CODEOWNERS file, no tier or platform policy document. The project is Intel-stewarded: LICENSE.BSD-3-Clause reads "Copyright (c) 1999-2026, Intel Corporation" and SECURITY.md routes reports to Intel's vulnerability handling. Intel employees author most recent commits. License is BSD-3-Clause OR GPL-2.0-only. Contributions go via GitHub PRs or acpica-devel@lists.linux.dev with a DCO Signed-off-by.

Top contributors since 2025-01-01 (git shortlog, inferred from commits, not declared): Saket Dumbre (Intel, 179 commits, release manager by pattern), ikaros (independent, 40), Maciej Wieczor-Retman (Intel, 26), Tony Luck (Intel, 19), Michal Camacho Romero (Intel, 18). RISC-V-affiliated recent contributors include Icenowy Zheng and Zhe Qiao (ISCAS, 5 commits each).

Culture on new ports: not documented. In practice RISC-V changes from external contributors were accepted without friction (the 2020 compile support merged in about one day as PR #616). Not verified: GitHub issues and discussions, so no explicit port-policy statements were checked.

ACPICA is architecture-neutral portable C. It has no per-architecture directories, no assembly, no JIT, no SIMD and no crypto.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2020-07-20/21 | Colin Ian King (Canonical) adds 64-bit RISC-V compilation to aclinux.h; merged as PR #616 by Robert Moore (Intel) | [0def627be](https://github.com/acpica/acpica/commit/0def627be), [PR #616](https://github.com/acpica/acpica/pull/616) |
| 2020-09 (release 20200925) | Same change reached Linux via Erik Kaneda's series | [lore.kernel.org](https://lore.kernel.org/linux-acpi/20201008025403.2401736-2-erik.kaneda@intel.com/) |
| 2022-09-23 (authored), 2023-03-22 (merged) | Sunil V L (Ventana Micro): RHCT structure definitions and MADT RISC-V INTC; PR #804 | [PR #804](https://github.com/acpica/acpica/pull/804) |
| 2023-06-28 | MADT PLIC, IMSIC, APLIC with dump and compile support; PR #878 | [PR #878](https://github.com/acpica/acpica/pull/878) |
| 2023-07-12 | Flags print fix; PR #880 | [PR #880](https://github.com/acpica/acpica/pull/880) |
| 2024-03-04 | SRAT RINTC affinity structure (Haibo Xu); PR #926 | [PR #926](https://github.com/acpica/acpica/pull/926) |
| 2024-03-25 | SPCR v4 and DBG2 RISC-V SBI subtype (Sia Jee Heng, StarFive); PR #931 | [PR #931](https://github.com/acpica/acpica/pull/931) |
| 2025-03-31 | RIMT (RISC-V IO Mapping Table) support (Sunil V L); PR #1003 | [PR #1003](https://github.com/acpica/acpica/pull/1003) |
| 2025-06-13 | RHCT compile/decompile/template fixes (Lv Zheng, SpacemiT); PR #1028 | [PR #1028](https://github.com/acpica/acpica/pull/1028) |
| 2026-06-09 | HEST notification type for RISC-V SSE (Himanshu Chauhan, Qualcomm); PR #1170 | [PR #1170](https://github.com/acpica/acpica/pull/1170) |
| 2026-06-05 or 2026-08-12 | EFI RISCV64 build target (Icenowy Zheng, ISCAS), commit 461f17ecd, Link to PR #1196 | [461f17ecd](https://github.com/acpica/acpica/commit/461f17ecd) |
| 2026-11-16 | PR #1262 RQSC table definitions opened, status unverified | [PR #1262](https://github.com/acpica/acpica/pull/1262) [NEEDS VERIFICATION] |

Discrepancy: the commit date of 461f17ecd is reported as 2026-06-05 in one finding and as 2026-08-12 in another. PR #1196 is reported closed (not merged) on GitHub, with the content applied as direct commits. [NEEDS VERIFICATION]

First release containing each change (git tags): #616 R09_25_20; #804 R03_31_23; #878 R06_28_23; #1003 R2025_04_04; #1028 20250807; #1170 and #1196 content 20260930. The tag listing had gaps (G20240322 for #880 and #926 may be incomplete).

Is it fully upstream? Yes. All RISC-V support is in the upstream master branch; no out-of-tree riscv64 patches were identified in the upstream repo.

## 3. Upstream Support Tier

No formal tier policy exists (no PLATFORMS.md, SUPPORT.md or tier document). The website describes support only as 32-bit and 64-bit platforms with an ANSI C environment and does not mention RISC-V. Support is by header portability (aclinux.h, acefi.h) and ACPI table definitions tracking the specification.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Formal tier | None | None | None |
| CI | Yes (x86_64 ubuntu-24.04 build and ASLTS) | None (no non-x86 job) | None |
| Release-blocking | Not documented | Not documented | Not documented |
| Official binaries | Windows zip and source tarballs; no riscv64 asset seen | None seen | None seen |
| 64-bit detection | aclinux.h, acefi.h | aclinux.h:198 | aclinux.h:200, acefi.h:54 |
| EFI build target | X64 | Not in .dsc (IA32, X64, RISCV64 only) | RISCV64 |

Source: [test-build.yml](https://github.com/acpica/acpica/blob/master/.github/workflows/test-build.yml), [releases](https://github.com/acpica/acpica/releases) (asset lists incomplete) [NEEDS VERIFICATION].

## 4. Technical Architecture and RISC-V-Specific Subsystems

Searches for riscv, rvv, vfloat32m1_t over the cloned tree found no RISC-V executable code. There is no arch directory, no *.S/*.s/*.asm file and no `asm` statement under source/. A keyword scan for simd/intrinsic/jit hit three unrelated files (nssearch.c, dspkginit.c, one aslts .asl test), which were not read.
| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Core library, OSL, interpreter | Portable C | Portable C | Portable C, scalar |
| JIT, SIMD, crypto, assembly | None | None | None; no ISA extensions (RVV, Zba, Zbb) used |
| 64-bit machine width (aclinux.h) | Yes | Yes (line 198) | Yes, `__riscv` with LP64 (line 200) |
| EFI port (acefi.h, AcpiPkg_*.dsc) | X64 | not listed | RISCV64 (acefi.h line 54, `__riscv_xlen == 64`) |
| MADT RISC-V controllers (RINTC type 24, IMSIC 25, APLIC 26, PLIC 27) | n/a | n/a | Full: header, compiler and disassembler tables |
| RHCT (ISA string, CMO, MMU, Hart Info nodes) | n/a | n/a | Full; fixes in PR #1028 |
| RIMT | n/a | n/a | Full (actbl2.h, dmtbinfo2.c) |
| SRAT RINTC affinity | n/a | n/a | Full per commit evidence, not re-grepped |
| SPCR v4, DBG2 SBI console subtype (0x0015) | n/a | n/a | Full |
| HEST SSE notification (value 12) | n/a | n/a | Full |
| RQSC | n/a | n/a | Missing in clone; PR #1262 unverified |

The RISC-V content is table structures, name strings, a width macro and an EFI build target. Files: actbl1.h, actbl2.h, dmtbinfo2.c, dmtable.c, ahtable.c, aclinux.h, acefi.h, two AcpiPkg .dsc files. A TODO/FIXME/stub grep over dmtbinfo2.c, actbl1.h and actbl2.h returned zero hits. Not read line by line: RIMT and RHCT struct bodies.

## 5. Build System, Cross-Compilation, and Toolchain

Build system is plain make (top-level Makefile, generate/unix/Makefile.config and Makefile.common). No CMake, setup.py, Cargo, Dockerfile or riscv-specific build document exists. Build docs are generate/unix/readme.txt, generate/efi/README and Makefile comments. The commands below were derived from reading the files and were not run.

Native riscv64 build:

    apt-get install build-essential bison flex m4
    git clone https://github.com/acpica/acpica && cd acpica
    make
    make install    # PREFIX=/usr default, DESTDIR supported

Output goes to generate/unix/bin. Cross build (derived, untested; nothing in the repo documents it):

    make CC=riscv64-linux-gnu-gcc ACPI_HOST=_LINUX

Host auto-detection uses `uname -s` of the build machine, and cross builds still need host bison, flex and m4 because parsers are generated during the build.

EFI acpidump for RISCV64 with EDK2 (from generate/efi/README, updated by 461f17ecd): set `EDK_ARCH` to the capitalised `uname -m` (RISCV64), then `build -p AcpiPkg/AcpiPkg.dsc -t GCC -a $EDK_ARCH -D DEBUG_ENABLE_OUTPUT=FALSE`. The GNU-EFI route (`make OS=efi`) has no riscv64 branch in generate/efi/Makefile.config.

Toolchain: readme states "gcc compiler (4+)"; no Clang minimum and no riscv-specific minimum is stated. A riscv64 compiler must define `__riscv` and `__LP64__` (true for lp64, lp64d, lp64f), otherwise aclinux.h falls back to a 32-bit width. Warnings are errors by default (-Werror, -std=c99); new compiler warnings fail the build unless NOWERROR=TRUE. Other variables: DEBUG, NOOPT, NOFORTIFY, M32, OPT_CFLAGS. A comment notes optimization "causes problems on some compilers such as gcc 4.4".

QEMU: no usage documented anywhere in the repo. Known build failures on riscv64: none found; the readme claims tools are "tested and supported as 32-bit versions only", which is old text contradicting the LP64 handling.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

Feature matrix: see Section 4. All ACPI tables defined for RISC-V in the spec versions tracked (RINTC, IMSIC, APLIC, PLIC, RHCT, RIMT, SRAT RINTC, SPCR v4, DBG2 SBI, HEST SSE) are present. The one known gap is RQSC (open PR #1262, unverified).

Functional gaps: none identified in source. Performance gaps: none attributable to missing SIMD, since there is no SIMD or hand-tuned code for any architecture. Data not available: benchmarks. Not verified: GitHub issues and RISE blog posts about riscv64 benchmarks. Security hardening gaps: Data not available: nothing riscv-specific is known beyond the NOFORTIFY build option. NaN and floating-point semantics: Data not available; GitHub issues on this topic were not checked. ACPICA is integer-only C by design [NEEDS VERIFICATION, not checked in source].

## 7. CI/CD Infrastructure

Two workflows exist in .github/workflows: [test-build.yml](https://github.com/acpica/acpica/blob/master/.github/workflows/test-build.yml) (push to branch `pending` or workflow_dispatch; installs bison flex m4; native `make` on ubuntu-24.04) and aslts.yml (push to branch `testing` with path filters, or workflow_dispatch; runs `./aslts.sh -e -m n64 -m o64` on ubuntu-24.04 and compares against expected output). The "n64/o64" values are ASLTS interpreter modes, not CPU architectures. `grep -rniE 'riscv|risc-v|risc_v|rv64' .github` returned zero matches. No other CI config (GitLab, Jenkins, Cirrus, Travis, CircleCI, Azure, AppVeyor) exists in the repo. Not verified: Actions run history and external CI. RISE runners: none found.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Build job | Yes (ubuntu-24.04, pending branch) | None | None |
| Test job | Yes (ASLTS, testing branch) | None | None |
| Cross-build or QEMU | n/a | None | None |
| Hardware | GitHub-hosted x86_64 | None | None |

## 8. Distribution and Release Status

- Upstream releases: latest 20260930 (30 Sep 2026), 15 assets, 12 seen (acpibin, acpidump, acpiexamples, acpiexec, acpihelp, acpisrc, source tarballs and zips); no asset name contains riscv. Asset lists of four older releases and 3 assets of 20260930 were not visible, so this is not fully confirmed. Source: [releases page](https://github.com/acpica/acpica/releases) [NEEDS VERIFICATION]. Release notes for 20260930 say EFI acpidump now builds for RISC-V 64-bit; this is source support, not a riscv64 asset.
- PyPI: `acpica` does not exist ([JSON](https://pypi.org/pypi/acpica/json) and [simple index](https://pypi.org/simple/acpica/) return 404). RISE wheel index also returns 404.
- Ubuntu 26.04 (resolute) riscv64: acpica-tools 20251212-1, source acpica-unix, component universe, Published 2025-12-31, via [Launchpad](https://api.launchpad.net/devel/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=acpica-tools&exact_match=true&distro_arch_series=https://api.launchpad.net/devel/ubuntu/resolute/riscv64&status=Published). Packages named acpica, python3-acpica, libacpica do not exist.
- Debian ([sources.debian.org](https://sources.debian.org/api/src/acpica-unix/)): forky and sid 20260930-1, trixie 20250404-1, bookworm 20200925-8. riscv64 binary status for Debian not checked.
- Arch Linux RISC-V: not confirmed (search page did not mention acpica; dynamic page, absence not proven). Fedora: Data not available, not searched.
- Debian/Ubuntu packaging patches for riscv64 were not inspected.

To get a working binary: on Ubuntu 26.04 riscv64 run `apt install acpica-tools`; otherwise build from source (Section 5).

## 9. Dependencies

| Dependency | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| bison | build-dependency, critical: generates iasl parsers (YACC) | Built in Ubuntu resolute riscv64 (2:3.8.2+dfsg-1ubuntu0.26.04.1) | Not checked | In Ubuntu 26.04 riscv64 | GNU project, no GitHub issues applicable; no blocking issues found |
| Flex | build-dependency, critical: generates iasl lexers (LEX) | Built in Ubuntu resolute riscv64 (2.6.4-8.2build2) | Not checked | In Ubuntu 26.04 riscv64 | No blocking issues found; issue search not performed. Listed in projects.yml; project-reports/flex.md does not exist |
| glibc | runtime-dependency, critical: C library (musl, EFI or Zephyr libc on other ports) | Not examined here | Not examined here | Not examined here | See [glibc report](glibc.md) (project-reports/glibc.md exists) |
| m4 | build tool installed alongside bison and flex in CI | Not checked | Not checked | Not checked | Indirect |

ACPICA has no other runtime third-party dependencies: no JIT, SIMD, crypto, compression or custom allocator libraries. Sources include only libc and OS headers, plus Zephyr and EFI headers for those ports. No CMakeLists.txt, setup.py, go.mod, Cargo.toml or package.json exists. GCC is the toolchain, not a declared dependency (project-reports/gcc.md exists).

## 10. Ecosystem Status

Omitted: ACPICA is a standalone library and toolset with no dependent package ecosystem.

## 11. Known Bugs and Active Issues

Data not available: GitHub issues for riscv64, riscv, risc-v and riscv nan floating (bug/performance) were not checked. Absence of issues is not confirmed.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [PR #1262](https://github.com/acpica/acpica/pull/1262) | actbl2: Add definitions for RISC-V RQSC | Open (opened 2026-11-16) [NEEDS VERIFICATION] | Low | Adds RQSC (QoS Controller) table definitions only; PR details unverified; the PR is listed under the repo name "open-acpica/acpica" |
| [PR #1196](https://github.com/acpica/acpica/pull/1196) | EFI: add RISCV64 support | Closed (not merged on GitHub); content landed as commit 461f17ecd [NEEDS VERIFICATION] | n/a | Date discrepancy noted in Section 2 |

Correctness bugs: the only RISC-V correctness fix found is [PR #1028](https://github.com/acpica/acpica/pull/1028) (merged 2025-06-13), fixing RHCT compile (Subtable Type parsing, optional padding for ISA string, automatic Length, Number of nodes and node-array offset), a decompile padding offset, and template errors (Nodes field, Number of nodes 4 not 2, Hart Info order). No open correctness bug was found; GitHub issues were not checked (see above).

## 12. Objections and Upstream Blockers

No objections or blockers were found. Not verified: PR discussions and issue comments, so this reflects commit history only. All RISC-V PRs found (#616, #804, #878, #880, #926, #931, #1003, #1028, #1170) merged; #1196 was applied as commits. Organizational: Intel maintainers (Saket Dumbre, Maciej Wieczor-Retman) merged these and signed off #1196. Acceptance probability for further RISC-V table and CI contributions: high based on this record, though no policy statement exists [NEEDS VERIFICATION].

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** distro

Justification: upstream CI has no riscv64 job: [test-build.yml](https://github.com/acpica/acpica/blob/master/.github/workflows/test-build.yml) and aslts.yml run only on x86_64 ubuntu-24.04, and a grep of .github for riscv finds nothing. Ubuntu 26.04 ships acpica-tools 20251212-1 on riscv64 (Launchpad), but the packaging diff was not checked for riscv64 patches, so the distribution floor gives orange (downstream-only), not yellow. Upstream has real RISC-V source support (rv64 compile, MADT/RHCT/RIMT tables, EFI RISCV64 build target; see [commit 461f17ecd](https://github.com/acpica/acpica/commit/461f17ecd)), but no CI or release asset exercises it. Neither upstream release assets nor PyPI carry riscv64 artifacts. ACPICA is portable C with no arch-specific code, so the optimization modifier does not apply.

Pending work that could change the grade: open PR #1262 (RISC-V RQSC table definitions, unverified) adds table definitions only and does not change the grade. No RISE involvement found: no RISE blog post, repo or funded work for ACPICA (the riseproject-dev organization has no ACPICA repository; the RISE blog feed was not fully checked [NEEDS VERIFICATION]). Evidence gaps: GitHub issues and PR bodies were not checked, so a riscv64 tracking issue is not confirmed absent. Debian/Ubuntu packaging patches for riscv64 were not inspected; finding none would raise this to yellow (clean-distro-build). Adding a riscv64 build job upstream would give yellow (build-only-ci). Adding a QEMU or native test job and publishing release artifacts would give blue or green.
## 14. Investment Analysis

RISE check: no RISE blog post, repository or funded work for ACPICA was found, so none of the work below is already covered. A separate RISE ACPI effort on EDK2 DynamicTablesPkg (MADT and RHCT) exists but is not ACPICA [NEEDS VERIFICATION]. Effort figures below are estimates, not sourced.

### 14.1 Functional Enablement

Source support is complete for current RISC-V tables. Remaining: review RQSC PR #1262 and confirm merge status; inspect Debian/Ubuntu packaging for riscv64 patches; confirm the native build and iasl/acpidump behaviour on riscv64 hardware (not documented upstream).

### 14.2 Performance Optimization

Not applicable: no SIMD or arch-specific code exists. No benchmark data was found; a baseline measurement of iasl compile and ASLTS time on riscv64 is optional.

### 14.3 CI/CD Infrastructure

Main gap. Add a riscv64 build job (native runner or QEMU) to test-build.yml and a riscv64 run of the ASLTS regression in aslts.yml. Workflows trigger only on branches `pending` and `testing`, so triggers need maintainer agreement.

### 14.4 Ecosystem Enablement

Not applicable. Bison and Flex are already built in Ubuntu 26.04 riscv64; Flex has no report in project-reports/.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Verify RQSC PR #1262 and track merge | 0.5 | RISE/community | Low |
| Functional | Inspect Debian/Ubuntu packaging for riscv64 patches (grade: orange to yellow) | 0.5 | RISE | Medium |
| CI/CD | Add riscv64 build job to test-build.yml | 1 | RISE with Intel maintainers | High |
| CI/CD | Add riscv64 ASLTS regression run (QEMU or native) | 2 | RISE with Intel maintainers | Medium |
| Distribution | Publish riscv64 release artifacts or confirm distro-only policy | 1 | Upstream maintainers | Low |

## 15. References

- [ACPICA repository](https://github.com/acpica/acpica)
- [ACPICA homepage](https://acpica.org/)
- [test-build.yml](https://github.com/acpica/acpica/blob/master/.github/workflows/test-build.yml)
- [ACPICA releases](https://github.com/acpica/acpica/releases)
- [Commit 461f17ecd, EFI: add support for RISCV64](https://github.com/acpica/acpica/commit/461f17ecd)
- [Commit 0def627b, 64 bit risc-v compilation](https://github.com/acpica/acpica/commit/0def627b)
- [Commit 8c048cee, MADT RISC-V external interrupt controllers](https://github.com/acpica/acpica/commit/8c048cee)
- [PR #616](https://github.com/acpica/acpica/pull/616)
- [PR #804](https://github.com/acpica/acpica/pull/804)
- [PR #878](https://github.com/acpica/acpica/pull/878)
- [PR #880](https://github.com/acpica/acpica/pull/880)
- [PR #926](https://github.com/acpica/acpica/pull/926)
- [PR #931](https://github.com/acpica/acpica/pull/931)
- [PR #1003](https://github.com/acpica/acpica/pull/1003)
- [PR #1028](https://github.com/acpica/acpica/pull/1028)
- [PR #1170](https://github.com/acpica/acpica/pull/1170)
- [PR #1196](https://github.com/acpica/acpica/pull/1196)
- [PR #1262](https://github.com/acpica/acpica/pull/1262)
- [Linux ACPI list: ACPICA 20200925 import](https://lore.kernel.org/linux-acpi/20201008025403.2401736-2-erik.kaneda@intel.com/)
- [Linux series: basic ACPI support for RISC-V](https://lore.kernel.org/all/Y+ViASnch0Fp1rju@spud/T/)
- [Linux series: ACPI NUMA support for RISC-V](https://patchew.org/linux/cover.1718268003.git.haibo1.xu@intel.com)
- [RISC-V ACPI RIMT specification](https://github.com/riscv-non-isa/riscv-acpi-rimt)
- [Launchpad: acpica-tools on Ubuntu resolute riscv64](https://api.launchpad.net/devel/ubuntu/+archive/primary?ws.op=getPublishedBinaries&binary_name=acpica-tools&exact_match=true&distro_arch_series=https://api.launchpad.net/devel/ubuntu/resolute/riscv64&status=Published)
- [Debian sources: acpica-unix](https://sources.debian.org/api/src/acpica-unix/)
- [PyPI acpica JSON (404)](https://pypi.org/pypi/acpica/json)
- [PyPI acpica simple index (404)](https://pypi.org/simple/acpica/)
- [RISE feed](https://riseproject.dev/feed/)
- [RISE members](https://riseproject.dev/members/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
