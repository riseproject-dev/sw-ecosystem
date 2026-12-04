---
title: Redfish
parent: Project Reports
color: green
---

{% include dependency-graph.html slug="dependencies" subset="redfish" %}

# Redfish

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** green<br/>
**Scope:** RISC-V (riscv64/linux) support status for Redfish<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Redfish is a management standard published by the DMTF (Distributed Management Task Force, Inc.). The repository assessed, [DMTF/Redfish-Publications](https://github.com/DMTF/Redfish-Publications), holds official copies of the published DSP8010 (schemas) and DSP8011 (message registries). At commit fa6d23d (2026-10-13) it has 19407 files: 11425 .json, 7083 .yaml, 309 .xml, 279 .map, 279 .bin (RDE dictionaries, data only), 17 .md and 5 .png. There are no .c, .h, .S, .rs or .go files, and no dependency manifest (no CMakeLists.txt, setup.py, go.mod, Cargo.toml, package.json, Makefile). The repo root holds CONTRIBUTING.md, LICENSE.md, README.md, csdl/, dictionaries/, json-schema/, mockups/, openapi/, profiles/ and registries/. It is a data-only specification repository, not compiled software.

Governance: per CONTRIBUTING.md, all contributions are reviewed and approved by DMTF members. Per README.md, non-members may file issues and PRs only for the standard message registries (DSP8011); other requests go to the Redfish Forum or the DMTF feedback portal. DMTF processes require DMTF board approval before publication. License is BSD 3-Clause, and contributions follow the Developer Certificate of Origin. Corporate maintainers, inferred from commit email domains only (no MAINTAINERS file exists) [NEEDS VERIFICATION]: Mike Raineri (Dell), 25 of 39 commits in the accessible history; Jeff Autor (HPE), 2 commits; a "GitHub Release Workflow" bot, 12 commits (quarterly "Version YYYY.N" commits, latest 2026-09-16).

Community stance on new ports: Data not available: the repository states nothing about platform ports, and Redfish Forum discussions were not checked. DMTF and Redfish are not RISE members or projects ([RISE members](https://riseproject.dev/members/)). Not verified: DMTF board and membership data [NEEDS VERIFICATION].

The companion Python client is [redfish on PyPI](https://pypi.org/pypi/redfish/json) (source repo DMTF/python-redfish-library). Redfish server and client implementations (OpenBMC bmcweb, Redfish-Tacklebox, libredfish) were out of scope.

## 2. Port History and Upstreaming Timeline

There is no port. Redfish-Publications has no riscv64 code to upstream.

| Date | Event | Source |
|---|---|---|
| 2023-09-26 | Earliest commit in the available commit history (39 commits to 2026-10-13); repo created around 2023-09 | [Redfish-Publications](https://github.com/DMTF/Redfish-Publications) commit history |
| 2023.3 release (Processor v1_19_0); commit 00df4c1ec "Version 2023.3", 2024-01-18, by the release bot | RISC-V added to ProcessorArchitecture, RV32 and RV64 added to InstructionSet | [csdl/Processor_v1.xml](https://github.com/DMTF/Redfish-Publications/blob/main/csdl/Processor_v1.xml), line 2477 |
| 2026-10-13 | Latest commit assessed, fa6d23d | [Redfish-Publications](https://github.com/DMTF/Redfish-Publications) commit history |

The author of the RISC-V enum change is not identifiable from this repo. No commit message contains "riscv" or "risc" (git log --grep). Searches for riscv, riscv64, risc-v and RISC-V returned 0 issues, 0 PRs and 0 commits in DMTF/Redfish-Publications, DMTF/python-redfish-library, DMTF/Redfish-Tools and DMTF/libredfish (the latter three: issues and PRs only). Fully upstream: yes, trivially, since the schema content is upstream DMTF content.

## 3. Upstream Support Tier

No formal tier or platform policy exists (no PLATFORMS.md, SUPPORT.md, MAINTAINERS, OWNERS or CODEOWNERS). There is no CI, no release-blocking platform and no compiled official binary.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Formal tier policy | None | None | None |
| CI | None (no .github directory) | None | None |
| Official binaries | None (data only) | None | None |
| Architecture-specific code | 0 files | 0 files | 0 files |
| Schema enum support | Not checked | Not checked | Yes: RISC-V, RV32, RV64 since v1_19_0 |

## 4. Technical Architecture and RISC-V-Specific Subsystems

There is no JIT, SIMD, crypto, assembly or GC-barrier code. Case-insensitive grep of all 19407 tracked files found 0 matches for riscv, __riscv, aarch64, arm64, TODO and FIXME. amd64 matched 2 files and x86_64 3 files, all mockup sample data (OperatingSystem and VirtualMedia examples), not architecture guards. Code search for vfloat32m1_t and riscv64 returned 0; "rvv" returned 3 false positives (a base64 blob in registries/README8011.htm and two AccountService mockups, the latter not read).

RISC-V appears only as schema data, in 23 files containing "risc-v":

- [csdl/Processor_v1.xml](https://github.com/DMTF/Redfish-Publications/blob/main/csdl/Processor_v1.xml): ProcessorArchitecture member "RISC-V" (line 369), InstructionSet members "RV32" ("RISC-V 32-bit", line 433) and "RV64" ("RISC-V 64-bit", line 445), all added in v1_19_0. Line 2477: "This version was created to add `RISC-V` to `ProcessorArchitecture`. It was also created to add `RV32` and `RV64` to `InstructionSet`. It was also created to add `Partition` to `ProcessorType`."
- Generated copies: openapi/Processor.v1_19_0 through v1_24_0 (11 .yaml files) and json-schema/Processor.v1_19_0 through v1_24_0 (11 .json files). These were not opened individually.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| JIT / SIMD / crypto / assembly | None | None | None |
| ISA extensions (RVV, Zba, Zbb) | n/a | n/a | None referenced |
| Schema data model | Not checked | Not checked | Present (enum only) |

The schema enum lets a Redfish service describe a RISC-V processor. It is not a software port.

## 5. Build System, Cross-Compilation, and Toolchain

There is no build system. BUILDING.md, INSTALL, CMakeLists.txt, cmake/, .ci/, docker/, Dockerfile.riscv64, Makefile, configure and .github/ are all absent. README.md describes a staging process and a proposal process for DSP8011 changes and nothing about building, compiling or installing. No toolchain version requirement, QEMU usage or known build failure applies. The README documents a `messages` directory that is not in the checkout.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Schemas, registries, mockups | Identical content | Identical content | Identical content |
| Processor architecture enum value | Not checked | Not checked | RISC-V (v1_19_0+) |
| Instruction set enum values | Not checked | Not checked | RV32, RV64 (v1_19_0+) |

Functional gaps: none in this repo. Performance gaps: not applicable (no code). Security hardening gaps: not applicable. NaN and floating-point semantics: not applicable. No benchmark data was found: issues for riscv64 performance and bugs number 0. Not verified: external benchmark data [NEEDS VERIFICATION]. Data not available: implementation-level (OpenBMC bmcweb, client library) feature coverage on riscv64.

## 7. CI/CD Infrastructure

No riscv64 CI exists. The tree at fa6d23d has no .github directory, and none of .gitlab-ci.yml, Jenkinsfile, .cirrus.yml, .travis.yml, azure-pipelines.yml or .circleci exist. No "riscv" string appears in any file outside .git. Only the default branch HEAD was checked; branches, forks and CI external to the repo are not visible. No RISE runner usage, QEMU or riscv64 hardware was found. The CI of DMTF/python-redfish-library was not read.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI workflows in repo | None | None | None |
| RISE runners | None | None | None |

## 8. Distribution and Release Status

- Redfish-Publications: git tags (latest 2025.4, 2026.1, 2026.2 via git ls-remote). Not verified: GitHub release asset filenames [NEEDS VERIFICATION]. The repo has no compiled code, so no riscv64 binary is expected.
- [redfish on PyPI](https://pypi.org/pypi/redfish/json): latest 3.4.2, with redfish-3.4.2-py3-none-any.whl and redfish-3.4.2.tar.gz; 94 files over all releases, none with "riscv" in the filename. The pure-Python wheel installs and runs on riscv64.
- RISE GitLab PyPI index (gitlab.com/api/v4/projects/56254198/packages/pypi/simple/redfish/): lists redfish 2.0.0 through 3.4.2, py3-none-any wheels plus sdists, mirrored from files.pythonhosted.org, 0 "riscv" matches. Redfish is not listed in the [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/).
- Ubuntu 26.04 (resolute) riscv64: python3-redfish 3.3.4-1, Published, pocket Release, architecture_specific=False (arch:all), per the Launchpad API. This is older than upstream 3.4.2. No binary packages named redfish or libredfish exist on resolute riscv64.
- Arch Linux RISC-V (archriscv.felixc.at): inconclusive, no working search endpoint found.

A user obtains a working client with `pip install redfish` (pure Python) or the Ubuntu python3-redfish package. Schema content is consumed directly from the repo or tags.

## 9. Dependencies

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| none identified | n/a | n/a | n/a | n/a | n/a |

No dependency manifest exists in the repository, and no JIT, SIMD, numerics, crypto, compression or allocator dependencies. Data not available: dependency graph data. No cross-references to other reports apply: projects.yml has no other Redfish implementation entries (such as bmcweb) [NEEDS VERIFICATION].

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| none | No riscv64 issues or PRs found | n/a | n/a | 0 results for riscv, riscv64, risc-v, RISC-V in Redfish-Publications, python-redfish-library, Redfish-Tools, libredfish |

Correctness bugs: none found. Not verified: the status of the libredfish repo [NEEDS VERIFICATION]. Implementation-level bugs (OpenBMC bmcweb, Redfish-Tacklebox) were not searched.

## 12. Objections and Upstream Blockers

No stated objections, technical blockers or organizational blockers were found; there is no tracking issue because the repository has no issues mentioning RISC-V. Acceptance probability for schema changes is not applicable, since RISC-V is already in the data model. Non-DMTF members can only propose changes to DSP8011 registries through issues and PRs; other changes go through the DMTF working group and board approval (README.md).

## 13. Readiness Assessment

- **Color:** green
- **Release provider:** upstream

Justification: [DMTF/Redfish-Publications](https://github.com/DMTF/Redfish-Publications) at fa6d23d (2026-10-13) holds only JSON, YAML, XML schemas, registries, mockups and RDE dictionary data, with no compiled or architecture-specific code, so it runs on riscv64 by construction and is not penalized for having no riscv64 CI. The schema already models RISC-V (ProcessorArchitecture "RISC-V", InstructionSet RV32 and RV64 since Processor v1_19_0 / 2023.3, in [csdl/Processor_v1.xml](https://github.com/DMTF/Redfish-Publications/blob/main/csdl/Processor_v1.xml)). The companion Python client [redfish on PyPI](https://pypi.org/pypi/redfish/json) (3.4.2) ships only py3-none-any wheels plus an sdist, and Ubuntu 26.04 riscv64 has python3-redfish 3.3.4-1 (arch:all). Caveat: BMC and server implementations (OpenBMC bmcweb and others) were not assessed, so this grades the spec and schema repo and the pure-Python client only.

Pending work: no open riscv64 issues or PRs exist in DMTF/Redfish-Publications, python-redfish-library, Redfish-Tools or libredfish. No RISE involvement with Redfish was found (DMTF is not a RISE member; no RISE blog post, wheel_builder entry or funded work; the RISE blog feed lists 10 recent posts, none mentioning Redfish, and post bodies were not scanned). Unverified lead: riseproject-dev/developer-cloud has files mentioning Redfish (for example docs/phase-2-openbmc-production/openbmc-riscv-bmc-plan.md, boards/compliance-requirements.md), but its contents are not verified, so only file paths are known [NEEDS VERIFICATION]. Redfish implementations (OpenBMC bmcweb, Redfish-Tacklebox, libredfish) could be graded separately, and dependent compiled implementations could change the picture for downstream stacks.

## 14. Investment Analysis

Already done or funded by RISE: nothing found for Redfish. No sizing below duplicates RISE work.

### 14.1 Functional Enablement

No work needed for the schema repo or the pure-Python client. Optional: confirm the Ubuntu python3-redfish package version lag (3.3.4-1 vs 3.4.2) is acceptable.

### 14.2 Performance Optimization

Not applicable; no code.

### 14.3 CI/CD Infrastructure

Not needed for the data repo. Optionally, a riscv64 import and smoke test of DMTF/python-redfish-library, whose CI was not read.

### 14.4 Ecosystem Enablement

The relevant gap is Redfish server and client implementations on RISC-V BMCs (OpenBMC bmcweb), which were not assessed. Evaluate as a separate project report.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | None for schema repo and pure-Python client | 0 | n/a | Low |
| Ecosystem | Separate assessment of OpenBMC bmcweb and Redfish-Tacklebox on riscv64 | 1 | Research | Medium |
| CI/CD | Optional riscv64 smoke test of python-redfish-library | 0.5 | Research | Low |

Effort figures are estimates, not research findings.

## 15. References

- [DMTF/Redfish-Publications](https://github.com/DMTF/Redfish-Publications)
- [csdl/Processor_v1.xml](https://github.com/DMTF/Redfish-Publications/blob/main/csdl/Processor_v1.xml)
- [Redfish standards page (DMTF)](https://www.dmtf.org/standards/redfish)
- [redfish on PyPI (JSON API)](https://pypi.org/pypi/redfish/json)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog](https://riseproject.dev/blog/)
- [RISE blog feed](https://riseproject.dev/feed/)
- [RISE Python wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [RISE GitLab PyPI index for redfish](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/redfish/)
- [Launchpad API, Ubuntu resolute riscv64 python3-redfish](https://api.launchpad.net/devel/ubuntu/+archive/primary?ws.op=getPublishedBinaries)
- [RISC-V server SoC bibliography (cites DSP0266)](https://docs.riscv.org/reference/server-soc/server_soc_bibliography.html)
- [riseproject-dev/developer-cloud](https://github.com/riseproject-dev/developer-cloud)
