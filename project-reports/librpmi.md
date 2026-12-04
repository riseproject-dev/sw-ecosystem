---
title: librpmi
parent: Project Reports
color: orange
dependencies:
  - name: GNU make
    relation: build-dependency
    criticality: critical
  - name: GCC
    relation: build-dependency
    criticality: critical
---

{% include dependency-graph.html slug="dependencies" subset="librpmi" %}

# librpmi

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange<br/>
**Scope:** RISC-V (riscv64/linux) support status for librpmi<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

librpmi is the reference implementation, as a library, of the RISC-V Platform Management Interface (RPMI) specification. It is plain C, libc-free, built with GNU Make into `librpmi.a` and a versioned shared library, and licensed BSD-2-Clause (COPYING.BSD). It targets MCU firmware, OpenSBI-domain system partitions, and hypervisors/emulators that emulate RPMI. The platform supplies a small environment layer (`rpmi_env_zalloc`, `rpmi_env_free`, `rpmi_env_readl`, `rpmi_env_writel`, `rpmi_env_printf` in include/librpmi_env.h). Repository: [riscv-software-src/librpmi](https://github.com/riscv-software-src/librpmi). Stars 19, forks 26 [NEEDS VERIFICATION] (single source; the figures are not otherwise confirmed).

Service groups implemented (per COMPLIANCE.md at HEAD 1969ed0, 2026-11-26): base, HSM, system reset, system suspend, system MSI, CPPC, voltage, clock, device power, performance, management mode, RAS agent, request forward, and logging (RPMI v2.0 draft). RPMI v1.0 (ratified 2025-07-16): all 13 groups have complete implementations except PERFORMANCE (0x000A), which is partial (missing events PERF_POWER_CHANGE, PERF_LIMIT_CHANGE, PERF_LEVEL_CHANGE). Tests are partial (S-mode tests missing) for SYSTEM_MSI, VOLTAGE, CLOCK, DEVICE_POWER and PERFORMANCE. SYSTEM_IRQ (0x000F) and TEE (0x0010) from the v2.0 draft are not implemented.

Governance: MAINTAINERS.md lists four maintainers (Anup Patel, Rahul Pathak, Ranbir Singh, Subrahmanya Lingappa), status Maintained. CONTRIBUTING.md and RELEASE.md exist. No CODEOWNERS, tier policy, PLATFORMS.md or SUPPORT.md. Commit author emails show the maintainers moved from Ventana Micro Systems to Qualcomm (Pathak: 43 Ventana commits then 7 Qualcomm; Patel: 29 then 9; Lingappa: 11 then 20; Singh: 3 then 2). Other contributors by commit email: Ivo Costa (SiFive, 23), Carlos Lopez (gmail, 16), Joshua Yeong (StarFive, 13), Charles Perry (Microchip, 8), Chris Friedt (Tenstorrent, 4), Liwen Wu (SpacemiT, 3), Ziang Wang (ByteDance, 1). The project lives in the riscv-software-src org and its About link points to a RISC-V Jira ticket (RVG-151) tied to the RISC-V International RPMI spec work. No RISE membership or sponsorship of librpmi is stated.

Community stance on new ports: not applicable. The library implements a RISC-V specification and has no non-RISC-V ports. New service groups are driven by the RPMI spec and tracked in COMPLIANCE.md.

## 2. Port History and Upstreaming Timeline

librpmi is RISC-V-native from its first commit; there is no riscv64 port to upstream. Data not available: a riscv64 porting history, because none exists (no issue matching "riscv64" exists; no riscv64 tracking issue found).

| Date | Event | Source |
|---|---|---|
| 2024-06-10 | First commit by Anup Patel, "Initial RPMI library with only base service group" | local git history of [the repository](https://github.com/riscv-software-src/librpmi) |
| 2024-07-22 | PR #16 lands, store hw_info in base group (fixes issue #15) | [PR #16](https://github.com/riscv-software-src/librpmi/pull/16) |
| 2024-11-19 | PR #47, RISC-V privilege level in RPMI context and groups | [PR #47](https://github.com/riscv-software-src/librpmi/pull/47) |
| 2025-02-01 | PR #52 fixes ISO C enumerator range (issue #51) | [issue #51](https://github.com/riscv-software-src/librpmi/issues/51) |
| 2025-07-16 | RPMI v1.0 ratified (as stated in COMPLIANCE.md) | COMPLIANCE.md in the repository |
| 2026-05-14 | PR #82 adds shared library and pkg-config metadata | [PR #82](https://github.com/riscv-software-src/librpmi/pull/82) |
| 2026-05-19 | v1.0.0 tag (commit 7aaff6b); Debian/RPM recipes via PR #85 | `git ls-remote --tags`; RELEASE.md |
| 2026-08-27 | RAS_AGENT (#107) and CPPC2 autonomous mode (#115) land | [PR #107](https://github.com/riscv-software-src/librpmi/pull/107), [PR #115](https://github.com/riscv-software-src/librpmi/pull/115) |
| 2026-10-08 | PR #113 adds GitHub Actions CI (ubuntu-24.04, macos-15) | [PR #113](https://github.com/riscv-software-src/librpmi/pull/113) |
| 2026-11-26 | HEAD 1969ed0 on main; no tag after v1.0.0 | repository history |

Key contributors: see Section 1. Fully upstream: yes, trivially, since all code is in the upstream repository.

Discrepancy: PR #89 ("release: bump version to 1.0.0") is listed as merged by title-based data, but the head commit e885b69 is not on main (patch-id comparison). A commit with the same title (7aaff6b) is on main and is the v1.0.0 tag. Merge status of #89 is uncertain. Similarly PRs #5, #94 and #95 are listed as merged by title-based data, but git evidence suggests #5 was closed unmerged and #94/#95 were superseded by reworked commits. Not verified: the authoritative PR state of these PRs [NEEDS VERIFICATION].

## 3. Upstream Support Tier

No formal tier policy exists (no tier or platform-support files; README and CONTRIBUTING mention no tiers). Evidence: CI runs on ubuntu-24.04 (x86_64) and macos-15 (arm64) only; one release marker, the v1.0.0 source tag; no official binaries found.

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Formal tier | none | none | none |
| CI | ubuntu-24.04, unit tests | macos-15, unit tests | none |
| Release-blocking | no policy | no policy | no policy |
| Official binaries | none found | none found | none found |

The matrix reflects host-side unit testing, not target platform support. The library has no architecture-specific code, so the three columns are equivalent at the source level.

## 4. Technical Architecture and RISC-V-Specific Subsystems

The library contains no architecture-specific components. Findings at commit 1969ed0 (2026-11-26):

- Top-level directories: docs, include, lib, packaging, scripts, test. No `arch/` or `riscv` directory.
- No `.S` or `.s` files; no inline `asm`; no `__riscv`, `__x86_64__`, `__aarch64__` or `__arm__` guards. The only `__builtin` use is a `__has_builtin(__builtin_offsetof)` guard in lib/librpmi_internal.h.
- No SIMD, JIT, crypto or intrinsics. Occurrences of `riscv` (7 non-code files: URLs and spec names), `riscv64`, `rvv` and `vfloat32m1_t` (0 each).
- Source size: roughly 12.4k lines in lib/*.c plus include/*.h; about 21.6k lines of C including tests.
- Stub markers: one `FIXME` in lib/rpmi_service_group_clock.c:235 (only the clock sub-tree of the requested clock is traversed); CPPC "not implemented" handling in lib/rpmi_service_group_cppc.c:88 and :267 is spec behavior, not a stub.

ISA extensions used: none. The "RISC-V" in the name refers to the RPMI specification.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Arch-specific code | none, not needed | none, not needed | none, not needed |
| Logic (all service groups) | scalar C | scalar C | scalar C |

## 5. Build System, Cross-Compilation, and Toolchain

Plain GNU Make; no CMake, configure or Dockerfile. Commands from README.md and the Makefile:

- Native build: `make` (outputs build/librpmi.a, build/librpmi.so.<major>.<minor>.<patch>, symlinks, build/librpmi.pc).
- Cross build with GCC: `make CROSS_COMPILE=riscv64-linux-gnu-` (Makefile lines 90-94 map CROSS_COMPILE to CC, AR, AS, LD; README.md lines 56-57).
- Clang: `make LLVM=1` (sets CC=clang, AR=llvm-ar, AS=llvm-as, LD=ld.lld, OBJCOPY=llvm-objcopy). Passing a target such as `EXTRA_CFLAGS="--target=riscv64-linux-gnu"` is an inference, not tested [NEEDS VERIFICATION].
- Tests: `make LIBRPMI_TEST=y` builds host-native ELFs; `make check` runs each build/test/*.elf. Debug: `LIBRPMI_DEBUG=y`.
- Install: `make install I=<dir>`; packages: `make deb-pkg`, `make rpm-pkg`; docs: `make docs` (doxygen, graphviz).
- Flags set by the Makefile: `-Wall -Werror -g -O2 -Wsign-compare -fPIC`. `-Werror` means new compiler warnings can break the build.
- For bare-metal toolchains (e.g. `riscv64-unknown-elf-`), `all` always builds the shared library; `make build/librpmi.a` may be needed. Not verified [NEEDS VERIFICATION].

Toolchain versions: no minimum GCC or Clang version is documented or enforced. Packaging requires `gcc` and `make` only (debian/control Build-Depends: debhelper-compat (= 13), gcc, make; rpm spec BuildRequires: gcc, make). packaging/debian/rules uses `DEB_HOST_GNU_TYPE`-prefixed tools, which resolves to riscv64-linux-gnu for riscv64 builds. GNU make features and GNU `readlink -f` are used.

QEMU: the repository gives no QEMU usage and no riscv64 build is documented as verified. A cross-built test ELF would need user-mode QEMU or binfmt_misc; this is a suggestion only. test/test_common.h has a comment "Qemu shared memory offsets" with hardcoded RPMI_SHM_SZ 8*1024 and RPMI_SLOT_SIZE 64.

Known build failures on riscv64: none found; no riscv64 build is known to have been attempted. Data not available: riscv64 build logs.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

Feature coverage is architecture-independent. Functional gaps are spec-level, not architecture-level: PERFORMANCE events, SYSTEM_IRQ and TEE groups, and S-mode tests for five groups (Section 1). Unreleased work since v1.0.0 includes Logging, REQUEST_FORWARD, RAS agent, CPPC2, a linked-list transport and clock/voltage fixes (no later tag).

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Library functionality | identical | identical | identical |
| Unit tests | run in CI (x86_64) | run in CI (macos-15) | not run in CI |

Performance gaps: Data not available: no benchmark data was found. No issue about "riscv64 performance" exists. No SIMD exists to be missing.

Security hardening gaps: Debian rules enable `hardening=+all`; no other hardening data was gathered. NaN / floating-point: no floating-point issues found; the library is protocol code and no issue mentions "riscv nan floating".

## 7. CI/CD Infrastructure

No riscv64 CI exists. Both workflow files at HEAD 1969ed0 were checked; `.github/workflows/` holds exactly two files. A case-insensitive match for riscv, qemu and cross across .github finds only a git URL in pr-checks.yml. No .gitlab-ci.yml, Jenkinsfile, .cirrus.yml, .travis.yml or .circleci exists.

- [unit.yml](https://github.com/riscv-software-src/librpmi/blob/main/.github/workflows/unit.yml): triggers on push to main and pull_request on main; matrix `os: [ubuntu-24.04, macos-15]`, fail-fast false; single step `make -j check LIBRPMI_TEST=y`, timeout 2 minutes.
- pr-checks.yml: pull_request on main; ubuntu-24.04; jobs checkpatch, commit-format (subject prefix `lib|include|test|docs|debian|build`) and docs (doxygen via `make htmldocs`).
- No workflow_dispatch or schedule triggers. No RISE runner use found in these files; no self-hosted runner.

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI | ubuntu-24.04 | macos-15 | none |
| Emulation / cross | no | no | none |
| RISE runners | no | no | no |

CI was added by [PR #113](https://github.com/riscv-software-src/librpmi/pull/113) (Ivo Costa, SiFive), merged 2026-10-08.

## 8. Distribution and Release Status

No riscv64 binary was found in any reachable channel. Per channel:

- Upstream releases: one tag, v1.0.0 (tag object 2c70d24f, commit 7aaff6be, 2026-05-19). Not verified: whether a GitHub Release with assets exists, and whether it has any riscv64 asset [NEEDS VERIFICATION].
- PyPI: no librpmi package (https://pypi.org/pypi/librpmi/json does not exist); the RISE wheel index has no entry. Not applicable to a C library.
- Debian: no librpmi source package (sources.debian.org has no entry).
- Ubuntu 26.04: only the unrelated librpmio10 (rpm 6.0.1-1build1) was found; exact-name librpmi: not found. Not fully verified [NEEDS VERIFICATION].
- Arch RISC-V: not listed; absence from the repository itself not confirmed.
- Data not available: downstream dependency and release data for this project.

Upstream ships Debian and RPM source recipes in packaging/ (PR #85, 2026-05-19): `Architecture: any`, `Multi-Arch: same` for library and dev packages; the RPM spec has `BuildArch: noarch` at line 27 (other subpackages not checked).

To get a working binary on riscv64: build from source with `make` natively, or `make CROSS_COMPILE=riscv64-linux-gnu-`, or use `make deb-pkg` / `make rpm-pkg`. Most users embed it in firmware (for example OpenSBI) and build it in their own tree.

## 9. Dependencies

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| GNU make | build-dependency, critical | Data not available: not checked | not applicable | Data not available | Not assessed |
| GCC | build-dependency, critical | Data not available: not checked | not applicable | Data not available | Not assessed |

The Makefile and *.mk files contain no external library dependency; the only `-l` flag is `-lrpmi` in the generated pkg-config file. No CMakeLists.txt, setup.py, go.mod, Cargo.toml or package.json exists. Test programs use stdio and stdlib. Doxygen and graphviz are needed for docs, and checkpatch.pl for CI; these were not checked for riscv64. Not verified: distro riscv64 availability of these dependencies [NEEDS VERIFICATION]. There is no JIT, SIMD, crypto or numerics dependency to recurse into.

## 11. Known Bugs and Active Issues

All 16 issues are closed; no open issues and no open PRs were found. `git ls-remote` shows 112 `refs/pull/*` heads, which were not classified. No riscv64-specific issue exists. Not verified: issue bodies and comments; statuses are title-based [NEEDS VERIFICATION].

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#64](https://github.com/riscv-software-src/librpmi/issues/64) | Lock functions should not be static inline | closed | Low | Platform override concern |
| [#63](https://github.com/riscv-software-src/librpmi/issues/63) | Header defines should be protected with ifndef guards | closed | Low | Platform override concern |
| [#51](https://github.com/riscv-software-src/librpmi/issues/51) | ISO C restricts enumerator values to range of int | closed | Low | Fixed by PR #52, 2025-02-01 |
| [#32-#43](https://github.com/riscv-software-src/librpmi/issues/43) | RPMI v1.0 Spec Sync tracking issues | closed | n/a | Feature tracking, #43 is Performance group |
| [#15](https://github.com/riscv-software-src/librpmi/issues/15) | hw_info input is not stored in base group | closed | Medium | Fixed by PR #16, 2024-07-22 |

Correctness bugs fixed in PRs (from commit messages): CPPC REG_ID/HART_ID wire order swapped and GET_FAST_CHANNEL_REGION response trimmed to 9 words (both in PR #115); voltage status reporting and linear range level packing ([PR #116](https://github.com/riscv-software-src/librpmi/pull/116)); transport dequeue and queue-full header fixes (commits cf29e5b, fbe6f05); clock refcounting fixes (late 2026). The open FIXME in clock sub-tree traversal is in lib/rpmi_service_group_clock.c:235.

## 12. Objections and Upstream Blockers

Stated objections to riscv64: none; the project is RISC-V-targeted. Technical blockers: none found. Organizational blockers: none found, though issue and PR discussions were not reviewed. Data not available: reviewer positions. Acceptance probability for riscv64 CI or packaging contributions: not assessable from the data; contributions from multiple vendors are accepted per CONTRIBUTING.md and commit history.

## 13. Readiness Assessment

- **Color:** orange (no-upstream-ci (no riscv64 CI, no distro package; not downstream-only because no distro ships it))
- **Release provider:** none

Justification: librpmi is a C library that builds compiled artifacts (librpmi.a/.so). Upstream CI ([unit.yml](https://github.com/riscv-software-src/librpmi/blob/main/.github/workflows/unit.yml)) runs only on ubuntu-24.04 and macos-15, with no riscv64 job, QEMU or cross-build. It publishes no riscv64 artifact: the only release marker is the v1.0.0 source tag, and release assets are not verified. No distro package was found (no Debian source package, Ubuntu 26.04 only has the unrelated librpmio10, Arch RISC-V not listed). Nothing indicates breakage, so it is not red, and it is not grey because the project is portable, arch-neutral C that targets RISC-V platform firmware by design and supports CROSS_COMPILE builds. Confidence is medium: release assets, issue discussions and dependency data are not verified.

Pending work that could change the grade: no open riscv64 issue or PR exists (all 16 issues closed, no open PRs). No RISE involvement was confirmed: librpmi lives in riscv-software-src, and the only lead is an unverified mention in the [December 2024 RISE webinar slides](https://riseproject.dev/wp-content/uploads/sites/25/2024/12/RISE-Webinar-December-2024.pdf) [NEEDS VERIFICATION] (the slides are images only, so the text is not verifiable). Maintainers moved from Ventana to Qualcomm, with contributors from SiFive, StarFive, Microchip, Tenstorrent and SpacemiT. Adding a riscv64 native or QEMU job running `make check LIBRPMI_TEST=y` would raise the grade to blue. Publishing v1.0.0 riscv64 artifacts, or a distro package, would also change the picture. Unreleased work has landed on main since v1.0.0 (no later tag).

## 14. Investment Analysis

RISE check before sizing: the 10 most recent posts in the [RISE feed](https://riseproject.dev/feed/) do not mention librpmi (0 matches for "rpmi"); the wheel builder does not list it; the riseproject-dev org has no librpmi repository. Older posts were not scanned, and the webinar-slide lead is unverified. No RISE-funded work was confirmed, so none is excluded from sizing. Effort figures below are estimates by the author, not derived from sources.

### 14.1 Functional Enablement

No porting work is required. Work item: verify a native riscv64 `make check LIBRPMI_TEST=y` and a `make CROSS_COMPILE=riscv64-linux-gnu-` build, and confirm `-Werror` cleanliness on current riscv64 GCC and Clang.

### 14.2 Performance Optimization

Not applicable: not an optimization-purpose project, no SIMD or hot loops identified, no benchmark data.

### 14.3 CI/CD Infrastructure

Add a riscv64 job to unit.yml (native runner or QEMU user-mode with binfmt). This is the change that would move the grade to blue.

### 14.4 Ecosystem Enablement

Provide a riscv64 package: build the in-tree Debian and RPM recipes on riscv64 and publish release artifacts for v1.0.0 or a later tag; propose inclusion in Debian (no source package exists).

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Verify native and cross riscv64 builds and tests | 0.5 | Contributor or RISE | Medium |
| CI/CD | Add riscv64 (native or QEMU) job to unit.yml | 1 | Contributor with upstream review | High |
| Distribution | Publish riscv64 release artifacts or distro package | 2 | Maintainers or distro maintainer | Medium |
| Release | Tag a post-v1.0.0 release including unreleased features | Data not available | Maintainers | Low |

## 15. References

- [librpmi repository](https://github.com/riscv-software-src/librpmi)
- [unit.yml workflow](https://github.com/riscv-software-src/librpmi/blob/main/.github/workflows/unit.yml)
- [PR #16](https://github.com/riscv-software-src/librpmi/pull/16)
- [PR #47](https://github.com/riscv-software-src/librpmi/pull/47)
- [PR #82](https://github.com/riscv-software-src/librpmi/pull/82)
- [PR #89](https://github.com/riscv-software-src/librpmi/pull/89)
- [PR #107](https://github.com/riscv-software-src/librpmi/pull/107)
- [PR #113](https://github.com/riscv-software-src/librpmi/pull/113)
- [PR #115](https://github.com/riscv-software-src/librpmi/pull/115)
- [PR #116](https://github.com/riscv-software-src/librpmi/pull/116)
- [Issue #15](https://github.com/riscv-software-src/librpmi/issues/15)
- [Issue #51](https://github.com/riscv-software-src/librpmi/issues/51)
- [Issue #43](https://github.com/riscv-software-src/librpmi/issues/43)
- [Issue #63](https://github.com/riscv-software-src/librpmi/issues/63)
- [Issue #64](https://github.com/riscv-software-src/librpmi/issues/64)
- [RISE blog feed](https://riseproject.dev/feed/)
- [RISE members](https://riseproject.dev/members/)
- [RISE Webinar December 2024 slides](https://riseproject.dev/wp-content/uploads/sites/25/2024/12/RISE-Webinar-December-2024.pdf)
- [awesome.ecosyste.ms listing for librpmi](https://awesome.ecosyste.ms/projects/github.com%2Friscv-software-src%2Flibrpmi)
- [Ubuntu 26.04 package search for librpmi](https://packages.ubuntu.com/search?keywords=librpmi&suite=resolute&searchon=names&section=all)
- [Debian sources API for librpmi](https://sources.debian.org/api/src/librpmi/)
- [Arch Linux RISC-V package search](https://archriscv.felixc.at/?q=librpmi)
- [PyPI JSON API for librpmi (no package)](https://pypi.org/pypi/librpmi/json)
