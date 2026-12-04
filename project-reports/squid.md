---
title: Squid
parent: Project Reports
color: orange
dependencies:
  - name: autoconf
    relation: build-dependency
    criticality: critical
  - name: automake
    relation: build-dependency
    criticality: critical
  - name: OpenSSL
    relation: runtime-dependency
    criticality: optional
  - name: GnuTLS
    relation: runtime-dependency
    criticality: optional
  - name: Nettle
    relation: runtime-dependency
    criticality: optional
  - name: libcap
    relation: runtime-dependency
    criticality: optional
  - name: Kerberos
    relation: runtime-dependency
    criticality: optional
  - name: OpenLDAP
    relation: runtime-dependency
    criticality: optional
  - name: Cyrus SASL
    relation: runtime-dependency
    criticality: optional
  - name: systemd
    relation: runtime-dependency
    criticality: optional
  - name: Linux-PAM
    relation: runtime-dependency
    criticality: optional
  - name: libecap
    relation: runtime-dependency
    criticality: optional
  - name: tdb
    relation: runtime-dependency
    criticality: optional
  - name: libnetfilter_conntrack
    relation: runtime-dependency
    criticality: optional
  - name: CppUnit
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="squid" %}

# Squid

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for Squid<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Squid is a caching HTTP/HTTPS forward and reverse proxy written in portable C++ and built with GNU autotools (Makefile.am, configure.ac, bootstrap.sh). Source: [squid-cache/squid](https://github.com/squid-cache/squid); homepage: [squid-cache.org](https://www.squid-cache.org/). The repository has about 20267 commits; the clone examined had HEAD 76d813169215a82dea60b8a0820d0b100120263e (2026-11-07). The latest upstream tag seen is SQUID_7_8 (via `git ls-remote --tags`). The license is GPL (GPLv2 per the FAQ); site content is CC BY-SA 2.5.

Governance: the Squid Software Foundation, a US non-profit, "provides representation and oversight" ([About Squid FAQ](https://wiki.squid-cache.org/SquidFaq/AboutSquid)). Its board per [Who We Are](https://wiki.squid-cache.org/WhoWeAre): Henrik Nordstrom (President), Francesco Chemolli (VP), Amos Jeffries (Secretary), Alex Rousskov (Treasurer). Squid is not a Linux Foundation or other umbrella-foundation project. Development discussion is on the squid-dev mailing list plus a separate bug tracker. The FAQ says most upkeep comes from individuals or small consulting shops.

Sponsors per SPONSORS.list in the repository: The Measurement Factory (Rousskov's company), Treehouse Networks NZ (linked to Jeffries only by inference from his commit email) [NEEDS VERIFICATION], DigitalOcean (CI farm droplets), SpinUp (website, wiki, mailing lists). Past sponsors: RackSpace (2014-2019), Augur TBBS (HTTP/2), Bloomberg L.P. (Squid-4 stabilisation). No company-employed maintainers are documented.

Top committers since 2024-01-01 (git log): Francesco Chemolli 158, Alex Rousskov 104, Amos Jeffries 97, Joshua Rogers 61, Eduard Bagdasaryan 51, Ricardo Ferreira Ribeiro 10.

Community stance on new ports: no written policy was found. In practice, portability fixes from outside contributors are accepted via GitHub PRs (for example [PR #856](https://github.com/squid-cache/squid/pull/856) from a Canonical engineer, reviewed and approved by Rousskov and Jeffries). No RISC-V-specific maintainer statement was found.

RISE Project: Squid is not a member and no RISE involvement was found (see Section 7 and Section 12). Canonical, which employs the author of the only upstream riscv64 fixes, is a RISE General Member per [RISE members](https://riseproject.dev/members/).

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2020 | Launchpad bug 1891396 "build failure in riscV64" (Squid 4.12): libatomic linking problem | [Launchpad bug 1891396](https://bugs.launchpad.net/bugs/1891396) |
| 2020-01/02 | OpenEmbedded commit "squid: Link with libatomic on riscv" | [openembedded-devel](https://www.openembedded.org/pipermail/openembedded-devel/2020-January/204638.html) |
| 2021-07-06 | PR #855 "Fix build on Ubuntu 21" and PR #856 "Fix build on RISC-V" opened | [PR #855](https://github.com/squid-cache/squid/pull/855), [PR #856](https://github.com/squid-cache/squid/pull/856) |
| 2021-07-08 | PR #856 merged to master (commit b98c6823c); PR #855 merged to master (commit 300437197) | local git history of the clone |
| 2021-07-29 | Both backported to the v5 branch (bfcf8620c and 763389783), first released in SQUID_5_1 (ChangeLog: "Fix build on RISC-V", under squid-5.1, 01 Aug 2021) | local git history; ChangeLog line 508 |
| 2021 | Master commits first released in SQUID_6_0_1 | `git tag --contains` |
| 2021-07 | Ubuntu bug 1934891 "squid: build failure for Impish RISC-V" | [ubuntu-sponsors](https://lists.ubuntu.com/archives/ubuntu-sponsors/2021-July/068915.html) |
| 2024-10-25 | PR #1917 merged (commit 240efcbb6), first in SQUID_7_0_1; general OS-specific CI. riscv appears only in the PR text; Not verified: PR text content [NEEDS VERIFICATION] | [PR #1917](https://github.com/squid-cache/squid/pull/1917) |
| 2026-03-18 | PR #2372 merged (commit a62833e8a): FreeBSD CI matrix with riscv64 commented out; unreleased, master only | [PR #2372](https://github.com/squid-cache/squid/pull/2372) |

Key contributors: Heinrich Schuchardt (Canonical) authored #855 and #856. Alex Rousskov (Measurement Factory) reviewed and shaped the #856 test. Francesco Chemolli authored the 2024 and 2026 CI changes.

Discrepancy: some sources cite commit bfcf8620c as the #856 merge; b98c6823c is the master commit (2021-07-08) and bfcf8620c is the v5 backport (committed 2021-07-29). Both refer to the same change.

Is it fully upstream? Yes. There is no out-of-tree riscv64 patch set known to upstream, and no upstream riscv64-specific code beyond the configure probe (Section 4). Distro-side patches were not checked (Section 8).

PR #855 content: the commit "tools.cc: don't ignore return value of setuid()" fixes a -Werror=unused-result error seen when cross-compiling for RISC-V Ubuntu 21.10. This is not RISC-V-specific code. Its link to Ubuntu bug 1934891 is not confirmed [NEEDS VERIFICATION]. Data not available: PR descriptions and comments; PR content comes from the patch text.

## 3. Upstream Support Tier

No formal tier policy was found. No PLATFORMS, SUPPORT or MAINTAINERS file exists in the repository root (checked by `git ls-tree` and name grep); the website says only that Squid "runs on most available operating systems, including Windows". The `.github` directory was not searched for CODEOWNERS or OWNERS files.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Upstream CI | Yes (GitHub Actions, ubuntu-24.04, plus Jenkins farm) | Not active; FreeBSD arm64 commented out as too slow | None; FreeBSD riscv64 commented out |
| Official binaries | None (source tarballs) [NEEDS VERIFICATION, release assets not verified] | None | None |
| Release-blocking | Not documented | Not documented | Not documented |
| Distro packages | Yes | Yes (Ubuntu squid-openssl is amd64/arm64 only per packages page) | Yes (Ubuntu, Debian, Alpine, OpenEmbedded) |

The Jenkins buildfarm referenced by PR #1917 lives outside the repository and was not inspected, so riscv64 jobs there are not ruled out. Upstream GitHub workflows contain none.

## 4. Technical Architecture and RISC-V-Specific Subsystems

Squid is portable C++ (C++17 mandatory, `AX_CXX_COMPILE_STDCXX([17],[noext],[mandatory])` at configure.ac line 100). A whole-tree source search shows:

- No architecture guards (`__riscv`, `__aarch64__`, `__x86_64__`, `__arm__`, `__i386__`, `__powerpc`, `__s390` and others): 0 hits.
- No inline assembly (`__asm__`, `asm volatile`): 0 hits. No `.S` or `.asm` files.
- No SIMD intrinsics (immintrin, emmintrin, xmmintrin, arm_neon) and no RVV code (`vfloat32m1_t`, `rvv`): 0 hits.
- No JIT backend, no arch-named files or directories (no arch/riscv, no src/arch).
- The only riscv text is the ChangeLog entry and a YAML comment in slow.yaml.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Hand-written assembly | none | none | none |
| SIMD/intrinsics | none | none | none |
| JIT | none | none | none |
| Atomics (libatomic probe in configure.ac, LIBATOMIC_CHECKER, lines ~401-431) | generic | generic | probe links -latomic when 1-byte compare-exchange is not native |
| Portable C++ scalar code | yes | yes | yes |

The one RISC-V-relevant piece is the libatomic probe. On riscv64, GCC emits 1-byte atomics as libatomic calls (`__atomic_compare_exchange_1`). The old probe only tested the 64-bit lock-free case, so -latomic was not added and linking failed. [PR #856](https://github.com/squid-cache/squid/pull/856) changed the probe to `std::atomic<uint8_t>(uint8_t(argc)).exchange(0) && std::atomic<uint64_t>{}.is_lock_free()`. Reviewer Rousskov suggested similar checks for 16-, 32- and 64-bit types, left out of scope; no follow-up issue or PR was found.

Quality rating: scalar portable C++, not a stub. There is nothing architecture-specific to implement. Performance consequences of this are not measured (Section 6).

## 5. Build System, Cross-Compilation, and Toolchain

Build system: GNU autotools. There is no CMakeLists.txt, no toolchain file, no Dockerfile, no BUILDING.md, no CONTRIBUTING.md, no QEMU recipe. INSTALL (21 lines) contains only `./configure --prefix=/usr/local/squid; make all; make install`. No riscv-specific build documentation exists.

Native build (derived from the repo, not documented as riscv-specific):

    ./bootstrap.sh        # only when building from git; release tarballs ship configure
    ./configure --prefix=/usr/local/squid
    make all && make install

Cross-build: no documented command. configure.ac supports standard autoconf `--host` and uses BUILDCXX and BUILDCXXFLAGS for build-host helper tools such as cf_gen ("Cross-compiling with HOSTCXX is deprecated. Use BUILDCXX instead."). An inferred, untested example:

    ./configure --host=riscv64-linux-gnu --prefix=/usr BUILDCXX=g++ BUILDCXXFLAGS="-O2" CC=riscv64-linux-gnu-gcc CXX=riscv64-linux-gnu-g++

Toolchain: a C++17 compiler is mandatory. Practical minimums of GCC 7 and Clang 5 are inferences from C++17 support, not upstream statements [NEEDS VERIFICATION]. Upstream CI in [quick.yaml](https://github.com/squid-cache/squid/blob/master/.github/workflows/quick.yaml) builds with gcc and clang on ubuntu-24.04. Build tools from CI package lists: autoconf, automake, libtool/libltdl, autoconf-archive, pkg-config, gperf, cppunit for tests.

configure probes `-march=native` (SQUID_CC_CHECK_ARGUMENT); `--disable-arch-native` turns it off. When cross-compiling, avoid leaking -march=native into target flags.

QEMU: no Squid documentation. The only indirect evidence is the vmactions/freebsd-vm action (QEMU-based) in slow.yaml, where riscv64 failed because the image was incomplete. Users would need their own qemu-user-static/binfmt or a riscv64 rootfs.

Known build failures (historical): libatomic link failure (Squid 4.12, fixed by #856 in 5.1/6.0.1); -Werror=unused-result on setuid() (fixed by #855). A OpenWrt riscv64 snapshot faillog directory for squid exists ([faillogs](https://mirror-03.infra.openwrt.org/snapshots/faillogs/riscv64_riscv64/packages/squid), 2025-02); whether it records a failure was not verified [NEEDS VERIFICATION].

The `layer-01-minimal.opts` flag set in test-suite/buildtests lists `--disable-*` and `--without-*` options for reducing optional dependencies; none are riscv-specific.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

Because the code is architecture-neutral, no functional gap by architecture was identified in the source. Data not available: no runtime test results on riscv64 hardware were found; the optional feature set (TLS backends, helpers) was checked only by package presence (Section 9).

- Functional gaps: none identified in code. Ubuntu notes that on riscv64 the `squid` binary is the GnuTLS flavour; the OpenSSL flavour `squid-openssl` is listed as not amd64/arm64, and whether it has a riscv64 build was not checked [NEEDS VERIFICATION]. The Launchpad results for `squid` on riscv64 confirm the package exists.
- Performance gaps: Data not available: no riscv64 benchmarks were found in GitHub issues, PRs or the RISE blog; broader web coverage is incomplete [NEEDS VERIFICATION]. There is no SIMD or assembly to be missing, so no SIMD-related delta applies.
- Security hardening gaps: Data not available: no riscv64-specific hardening discussion was found.
- NaN / floating-point semantics: no riscv-specific floating-point issues found (no matching issues for "riscv nan floating").

## 7. CI/CD Infrastructure

Upstream workflows were read in full: [coverity-scan.yaml](https://github.com/squid-cache/squid/blob/master/.github/workflows/coverity-scan.yaml), [quick.yaml](https://github.com/squid-cache/squid/blob/master/.github/workflows/quick.yaml), [slow.yaml](https://github.com/squid-cache/squid/blob/master/.github/workflows/slow.yaml). No .gitlab-ci.yml, Jenkinsfile, .cirrus.yml or .travis.yml exists. No riscv64 job, runner, QEMU or binfmt setup exists in any workflow.

- coverity-scan.yaml: weekly schedule and workflow_dispatch, ubuntu-24.04, squidcache/buildfarm-coverity container.
- quick.yaml: push to master and auto, pull_request, workflow_dispatch; functionality, source-maintenance, build-tests (gcc and clang x 3 layers) and CodeQL, all ubuntu-24.04.
- slow.yaml: push to the `auto` branch and workflow_dispatch; linux-distros (container squidcache/buildfarm-OS on ubuntu-24.04: centos-stream, debian, fedora, gentoo, opensuse, ubuntu), macos-26, freebsd (vmactions/freebsd-vm, releases 15.1 and 14.4), openbsd 7.9.

The only riscv line (slow.yaml, freebsd matrix):

    platform:
      - amd64
      # We are ready to support multiple platforms, but
      # - arm64 is too slow as of 2026-02 (> 6 hours per run, GitHub times out)
      # - riscv64 not working as of 2026-02 (GitHub image is incomplete)
      # We expect these problems to be solved some time soon.

Because slow.yaml runs only on pushes to `auto` or manual dispatch, an enabled riscv64 entry would not run on PRs.

Discrepancy in FreeBSD versions: the original PR #2372 commits listed FreeBSD 15.0, 14.3, 13.5; current master lists 15.1 and 14.4. This does not change the riscv64 conclusion.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Linux distro container CI | Yes (x86_64) | No | No |
| FreeBSD VM CI | Yes | Commented out (too slow) | Commented out (image incomplete) |
| RISE runners | n/a | n/a | None found |
| Hardware | GitHub-hosted ubuntu-24.04 | none | none |

RISE: no blog posts, repos or funded work about Squid were found (RISE sitemap lists 39 posts, none mentioning Squid; RSS feed first page has 0 occurrences; wheel builder list has no squid; no Squid repository under the riseproject-dev organization). Not verified: the full text of all RISE blog posts [NEEDS VERIFICATION].

## 8. Distribution and Release Status

- Upstream release assets: not listed; Data not available: release asset filenames [NEEDS VERIFICATION]. Squid is believed to be distributed as source tarballs from squid-cache.org; this was not verified.
- PyPI: no `squid` project exists on PyPI; there is no Squid package and no riscv64 wheel. The RISE wheel-builder index also has no squid files.
- Ubuntu 26.04 (resolute): Launchpad lists three Published `squid` binaries on riscv64: 7.2-2ubuntu2 (Release), 7.7-0ubuntu0.26.04.2 (Updates, published 2026-11-05) and 7.7-0ubuntu0.26.04.2 (Security). See [Ubuntu squid package](https://packages.ubuntu.com/resolute/squid). Earlier Ubuntu riscv64 builds exist for noble 6.5, mantic 6.1-2ubuntu1, jammy 5.7/5.9 and lunar 5.7, e.g. [noble build](https://blueprints.launchpad.net/ubuntu/+source/squid/6.5-1ubuntu1/+build/27186483).
- Debian sid: [squid riscv64](https://packages.debian.org/sid/riscv64/squid) shows 7.8-1; [squid-purge 6.1-2](https://packages.debian.org/sid/riscv64/squid-purge/download) also seen.
- Alpine: [v3.20 riscv64 squid](https://pkgs.alpinelinux.org/package/v3.20/main/riscv64/squid).
- OpenEmbedded: libatomic link support added in 2020 (see Section 2).
- Arch Linux RISC-V: no squid entry found in the status page; this is not proof of absence.
- Fedora: Data not available: not searched.

Whether the distro packages carry riscv64-specific patches was not checked. A user needs a distro with riscv64 support (Debian, Ubuntu, Alpine) and installs `squid`; otherwise build from source per Section 5.

## 9. Dependencies

Dependencies come from configure.ac checks (nettle >= 3.4 line 1023, gnutls >= 3.4.0 line 1040, openssl line 1055, Kerberos lines 1139-1163, ldap line 1196, libsasl2 line 1214, libsystemd >= 209 line 1223, libcap >= 2.09 line 1964, libecap 1.0 line 846, libnetfilter_conntrack line 1415, cppunit line 1742, pam in acinclude/pam.m4, tdb in acinclude/tdb.m4). Squid has no JIT, SIMD or bundled allocator dependency. The table is based on the Ubuntu ports Packages index for resolute (Ubuntu 26.04) riscv64, as of 2026-12-04. "Packaged" means the package name appears in that index. Data not available: riscv64 test status and blocking issues for any dependency.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| autoconf | Build-time, critical | Data not available: not probed | Data not available | Data not available | Data not available |
| automake | Build-time, critical | Data not available: not probed | Data not available | Data not available | Data not available |
| OpenSSL | TLS and crypto (optional backend) | Packaged (libssl-dev, libssl3t64 3.5.5-1ubuntu3) | Not checked | Ubuntu package | See project-reports/openssl.md |
| GnuTLS | TLS and crypto (optional); Ubuntu riscv64 squid uses it | Packaged (libgnutls28-dev, libgnutls30t64 3.8.12-2ubuntu1) | Not checked | Ubuntu package | No report yet |
| Nettle | Crypto primitives, helpers (optional) | Packaged (nettle-dev, libnettle8t64 3.10.2-1) | Not checked | Ubuntu package | No report yet |
| libcap | Linux capabilities (optional) | Packaged (libcap-dev, libcap2 1:2.75-10ubuntu2) | Not checked | Ubuntu package | See project-reports/libcap.md |
| Kerberos | Negotiate/GSSAPI authentication (MIT krb5 or Heimdal; optional) | Packaged (libkrb5-dev 1.22.1-2ubuntu4) | Not checked | Ubuntu package | No report yet |
| OpenLDAP | LDAP authentication helpers (optional) | Packaged (libldap-dev 2.6.10+dfsg-1ubuntu5) | Not checked | Ubuntu package | No report yet |
| Cyrus SASL | SASL authentication helper (optional) | Packaged (libsasl2-dev 2.1.28+dfsg1-9ubuntu3) | Not checked | Ubuntu package | No report yet |
| systemd | Service notification (libsystemd, optional) | Packaged (libsystemd-dev 259.5-0ubuntu3) | Not checked | Ubuntu package | No report yet |
| Linux-PAM | PAM authentication helper (optional) | Packaged (libpam0g-dev 1.7.0-5ubuntu3) | Not checked | Ubuntu package | Not checked |
| libecap | eCAP content adaptation (optional) | Packaged as libecap3-dev 1.0.1-4build1 (libecap-dev not found) | Not checked | Ubuntu package | Not in projects.yml |
| tdb | Key-value store for session helper (optional) | Packaged (libtdb-dev 2:1.4.14+samba4.23.6+dfsg-1ubuntu2) | Not checked | Ubuntu package | Not in projects.yml |
| libnetfilter_conntrack | Transparent proxy and QoS (optional) | Packaged (libnetfilter-conntrack-dev 1.1.1-1) | Not checked | Ubuntu package | Not in projects.yml |
| CppUnit | Unit-test framework (test only, optional) | Packaged (libcppunit-dev 1.15.1-4build2) | Not checked | Ubuntu package | Not checked |

Deep-dive: of these, OpenSSL, GnuTLS and Nettle carry crypto code with architecture-specific optimizations; Data not available: their riscv64 implementation quality and their own dependencies are not covered. Overall, every probed dependency and Squid 7.2 itself is present in the Ubuntu 26.04 riscv64 index; no blocker was found on this evidence. This is a single-source finding (one package index) [NEEDS VERIFICATION].

## 11. Known Bugs and Active Issues

No issues in squid-cache/squid match "riscv", "riscv64", "risc-v", "riscv64 performance", "riscv64 bug" or "riscv nan floating", and no commits match beyond local history, which shows only the commits in Section 2. bugs.squid-cache.org was not searched, so bugs filed there are not ruled out [NEEDS VERIFICATION].

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [PR #856](https://github.com/squid-cache/squid/pull/856) | Fix build on RISC-V | Merged 2021-07-08 | Build failure | Fixed in 5.1 and 6.0.1; follow-up suggestion for 16/32/64-bit probes not tracked |
| [PR #855](https://github.com/squid-cache/squid/pull/855) | Fix build on Ubuntu 21 | Merged 2021-07-08 | Build failure (-Werror) | Not RISC-V-specific code |
| [PR #2372](https://github.com/squid-cache/squid/pull/2372) | CI: enhance FreeBSD staging tests | Merged 2026-03-18, unreleased | CI | riscv64 FreeBSD entry commented out |

Correctness bugs: none found. Open riscv64 issues or PRs: none found.

## 12. Objections and Upstream Blockers

- Stated objections: none found. Data not available: PR descriptions and comments, so reviewer comments beyond commit messages are not known [NEEDS VERIFICATION]. In #856 the reviewers shaped the test and approved on 2021-07-07.
- Technical blockers: none identified in the source. The only riscv64 CI blocker recorded is an incomplete GitHub-side FreeBSD riscv64 image (slow.yaml comment, 2026-02), described as expected to be solved "some time soon"; the #2372 commit history says the same.
- Organizational blockers: no riscv64 CI owner, no tier policy, Squid not a RISE member, no riscv-focused maintainer. Maintainer time appears concentrated on a small group (Section 1).
- Acceptance probability: Data not available: no riscv64 contribution beyond #855 and #856 was attempted. Both were accepted within two days, which suggests low friction for small portability fixes [NEEDS VERIFICATION, two data points].

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** distro

Justification: Squid is compiled C++ and upstream has no riscv64 CI. Its three workflows (coverity-scan, quick, slow) are x86_64 only, and the only riscv64 mention is a commented-out FreeBSD matrix entry in [slow.yaml](https://github.com/squid-cache/squid/blob/master/.github/workflows/slow.yaml) ("riscv64 not working as of 2026-02"). Distros ship riscv64 packages (Ubuntu 26.04 squid 7.7, Debian sid 7.8-1, Alpine, OpenEmbedded), but riscv64 patch status in their packaging was not checked, so the distribution floor gives orange rather than yellow. The 2021 upstream riscv64 libatomic configure fix ([PR #856](https://github.com/squid-cache/squid/pull/856)) is merged and released in 5.1/6.0.1; the distro packages are Ubuntu/Debian, not upstream, and there are no upstream riscv64 release assets or PyPI wheels.

Pending work that could change the grade: no open riscv64 issues or PRs upstream. The #2372 comment (merged 2026-03-18) says FreeBSD riscv64 CI may be enabled once the GitHub image is complete, which would give build and test CI via QEMU. No RISE involvement found. If Debian/Ubuntu riscv64 packaging is confirmed free of riscv64-specific patches, the grade would rise to yellow (clean-distro-build). Not checked: bugs.squid-cache.org and the Jenkins buildfarm.

## 14. Investment Analysis

Prior RISE work: none found for Squid (Section 7), so no sizing is netted out. Effort figures below are estimates, not sourced.

### 14.1 Functional Enablement

No functional gap in source was found. Remaining work is verification: confirm Debian and Ubuntu packaging carry no riscv64-specific patches (this would move the grade to yellow), and confirm that both TLS flavours (`squid` and `squid-openssl`) build and run on riscv64. Also smoke-test the helpers (auth, session with tdb) on riscv64 hardware.

### 14.2 Performance Optimization

Squid has no SIMD or assembly, so there is no arch-specific kernel to port. Performance work would be profiling on riscv64 hardware and, if needed, in the TLS libraries (OpenSSL, GnuTLS, Nettle) that Squid links. No benchmark baseline exists (Section 6).

### 14.3 CI/CD Infrastructure

Add an upstream riscv64 job, either by enabling the FreeBSD riscv64 matrix entry when the image is usable, or a Linux riscv64 container job on a RISE or native riscv64 runner in slow.yaml. Jobs in slow.yaml run only on the `auto` branch, which matches Squid's staging model.

### 14.4 Ecosystem Enablement

Not applicable: Squid has no dependent package ecosystem that must be enabled.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Audit Debian/Ubuntu riscv64 packaging for riscv64-specific patches | 0.5 | RISC-V investor or distro maintainers | High |
| Functional | Runtime smoke test of squid and squid-openssl and helpers on riscv64 hardware | 1 | RISC-V investor | High |
| CI/CD | Add riscv64 job to slow.yaml (QEMU FreeBSD or Linux container) and upstream it | 2 | Squid project with contributor | High |
| Functional | Extend libatomic probe to 16/32/64-bit types (maintainer suggestion in #856) | 0.5 | Contributor | Low |
| Performance | Baseline benchmark riscv64 vs arm64 on a standard proxy workload | 2 | RISC-V investor | Medium |
| Documentation | Upstream riscv64 build and cross-compile notes (INSTALL has none) | 0.5 | Contributor | Low |

## 15. References

- [Squid repository](https://github.com/squid-cache/squid)
- [Squid homepage](https://www.squid-cache.org/)
- [About Squid FAQ](https://wiki.squid-cache.org/SquidFaq/AboutSquid)
- [Who We Are](https://wiki.squid-cache.org/WhoWeAre)
- [PR #855 Fix build on Ubuntu 21](https://github.com/squid-cache/squid/pull/855)
- [PR #856 Fix build on RISC-V](https://github.com/squid-cache/squid/pull/856)
- [PR #1917 Use GitHub Actions for more OS-specific build tests](https://github.com/squid-cache/squid/pull/1917)
- [PR #2372 CI: enhance FreeBSD staging tests](https://github.com/squid-cache/squid/pull/2372)
- [slow.yaml](https://github.com/squid-cache/squid/blob/master/.github/workflows/slow.yaml)
- [quick.yaml](https://github.com/squid-cache/squid/blob/master/.github/workflows/quick.yaml)
- [coverity-scan.yaml](https://github.com/squid-cache/squid/blob/master/.github/workflows/coverity-scan.yaml)
- [Launchpad bug 1891396](https://bugs.launchpad.net/bugs/1891396)
- [Ubuntu bug 1934891 sponsors thread](https://lists.ubuntu.com/archives/ubuntu-sponsors/2021-July/068915.html)
- [OpenEmbedded: Link with libatomic on riscv](https://www.openembedded.org/pipermail/openembedded-devel/2020-January/204638.html)
- [Ubuntu resolute squid package](https://packages.ubuntu.com/resolute/squid)
- [Ubuntu noble 6.5-1ubuntu1 riscv64 build](https://blueprints.launchpad.net/ubuntu/+source/squid/6.5-1ubuntu1/+build/27186483)
- [Debian sid squid riscv64](https://packages.debian.org/sid/riscv64/squid)
- [Debian sid squid-purge riscv64](https://packages.debian.org/sid/riscv64/squid-purge/download)
- [Alpine v3.20 riscv64 squid](https://pkgs.alpinelinux.org/package/v3.20/main/riscv64/squid)
- [OpenWrt riscv64 squid faillogs](https://mirror-03.infra.openwrt.org/snapshots/faillogs/riscv64_riscv64/packages/squid)
- [RISE members](https://riseproject.dev/members/)
- [RISE project](https://riseproject.dev/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
