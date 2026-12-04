---
title: HAProxy
parent: Project Reports
color: yellow
dependencies:
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: GNU make
    relation: build-dependency
    criticality: critical
  - name: glibc
    relation: runtime-dependency
    criticality: critical
  - name: OpenSSL
    relation: runtime-dependency
    criticality: critical
  - name: PCRE2
    relation: runtime-dependency
    criticality: critical
  - name: zlib
    relation: runtime-dependency
    criticality: optional
  - name: Lua
    relation: runtime-dependency
    criticality: optional
  - name: jemalloc
    relation: runtime-dependency
    criticality: optional
  - name: aws-lc
    relation: runtime-dependency
    criticality: optional
  - name: wolfSSL
    relation: runtime-dependency
    criticality: optional
  - name: LibreSSL
    relation: runtime-dependency
    criticality: optional
  - name: libatomic
    relation: runtime-dependency
    criticality: critical
  - name: VTest
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="haproxy" %}

# HAProxy

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** yellow (build-only-ci)<br/>
**Scope:** RISC-V (riscv64/linux) support status for HAProxy<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

HAProxy is a TCP/HTTP load balancer and reverse proxy written in portable C, licensed GPL v2 for the core with an LGPL exemption for exportable include files and an OpenSSL linking exception (LICENSE in the [repository](https://github.com/haproxy/haproxy)). The checked tree is at HEAD e2fd957dce9e (2026-12-04), VERSION 3.6-dev0. Homepage: [haproxy.org](https://www.haproxy.org/).

Governance: no foundation. Willy Tarreau is founder and lead; a core team maintains several branches in parallel. The MAINTAINERS file lists per-subsystem maintainers who may reject changes on their parts. Patches go through the mailing list. The GitHub tracker is for bugs and feature requests only.

Corporate involvement: HAProxy Technologies is the commercial entity (Enterprise, ALOHA, support). In the top 3000 commits (2026-03-10 to 2026-12-03), Willy Tarreau authored 879, Christopher Faulet 597, Amaury Denoyelle 403, Olivier Houchard 234, William Lallemand 216 and Frederic Lecaille 147, mostly with haproxy.com addresses. Other contributors include Tim Duesterhus, Ilia Shipitsin, Greg Kroah-Hartman (Linux Foundation address) and Manu Nicolas (Criteo). haproxy.org credits Loadbalancer.org with contributed time and money.

Stance on new ports: portability-driven. CONTRIBUTING requires gcc and rejects assembly code without a portable alternative. Willy Tarreau fixed RISC-V portability issues quickly (see Section 2). There is no RISC-V mention on haproxy.org, and neither HAProxy nor HAProxy Technologies is a [RISE member](https://riseproject.dev/members/).

## 2. Port History and Upstreaming Timeline

There is no dedicated "add RISC-V port" commit. HAProxy has no per-architecture code, so riscv64 works as portable C. Evidence from `git log --grep` and `-S` over the history (reaching 2005):

| Date | Event | Source |
|---|---|---|
| 2021-11-14 | Commit 70c268b4d (Willy Tarreau), "BUILD: makefile: simplify detection of libatomic". Earliest RISC-V reference in the repo. Cites issue #1455: RISC-V needs libatomic for single-byte atomics. Tested on armv7, aarch64, mips, riscv and i386. | git history of [haproxy/haproxy](https://github.com/haproxy/haproxy) |
| 2022-09-17 | Issue #1871: reg-tests run on QEMU-emulated riscv64 (Fedora Rawhide, HAProxy 2.7-dev4). Closed 2023-01-23. | [#1871](https://github.com/haproxy/haproxy/issues/1871) |
| 2022-10 | Commit 5526f922a (Ilya Shipitsin), "CI: add monthly gcc cross compile jobs", adds the riscv64-linux-gnu entry to cross-zoo.yml. Date reported as 2022-10-18 in one source and 2022-10-30 in another; discrepancy not resolved. | git history |
| 2024-04-05, 2024-05-15 | Commits c499cd15c, 276cdc11e, 845fb846c (Willy Tarreau): unaligned-access and packed-struct fixes. Commit text mentions RISC-V unaligned traps emulated by the OS at heavy cost. | git history |
| 2024-04-20 to 2024-07-05 | Issue #2545 (h1.c byte-range loop bug, generic). Maintainer tested the fix on riscv64. | [#2545](https://github.com/haproxy/haproxy/issues/2545) |

Key contributors: Willy Tarreau (HAProxy Technologies figure, inferred from the commit data), Ilya Shipitsin. Everything is upstream by construction since no riscv64-specific code exists. Not verified: the text of issue #1455.

## 3. Upstream Support Tier

No formal tier policy exists: no PLATFORMS.md, SUPPORT.md or doc/platforms. INSTALL says builds use one Makefile with a TARGET preset and that the platform list prints when no TARGET is given. The README badges cover Illumos, NetBSD, FreeBSD, VTest and CrossCompile. Upstream distributes source tarballs; the [releases page](https://github.com/haproxy/haproxy/releases) shows "There aren't any releases here" [NEEDS VERIFICATION], while `git ls-remote --tags` shows tags up to v3.5.0 and v3.6-dev0. These two are not contradictory: tags exist, GitHub release objects do not appear to.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Native CI | Yes (Linux, vtest, others in .github/workflows) [NEEDS VERIFICATION per job] | Travis cron job on arm64-graviton2 (.travis.yml) | None |
| Cross-compile CI | n/a | aarch64-linux-gnu in cross-zoo.yml | riscv64-linux-gnu in cross-zoo.yml |
| Test execution in CI | Yes | Yes (Travis cron) | No |
| Upstream binaries | None | None | None |
| Arch-specific code | Yes (18 files with x86 guards) | Yes (13-14 files with arm guards) | None |

## 4. Technical Architecture and RISC-V-Specific Subsystems

A grep of `src` and `include` for `__riscv` and `__riscv_xlen` returns 0 hits. There are no .S files, no arch directories, no JIT backend of HAProxy's own and no RVV or Zba/Zbb dispatch. riscv64 mentions in the tree are only: cross-zoo.yml lines 51-54; a comment in src/xz_dec_stream.c line 162 on code size on x86 and RISC-V; and the disabled `XZ_DEC_RISCV` BCJ filter switch in include/import/xz_config.h line 23 and xz_private.h lines 42-43 and 109 (the BCJ decoder source is not in the tree).

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Atomics (atomic.h, atomic-ops.h) | Hand-written asm | Hand-written asm, plus ARMv8.1-A guard `__ARM_FEATURE_ATOMICS` | No branch; GCC `__atomic`/`__sync` builtins (scalar), lowered by the compiler |
| Unaligned access (intops.h, net_helper.h, compat.h) | Arch-specific path | Arch-specific path | Generic fallback (scalar); packed-union loads kept because gcc 13.2 turns a riscv64 memcpy unaligned load into a function call |
| Hashing and compression (sha1.c, slz*.c, xxhash.h) | Guards (intrinsics/asm) | Guards | Portable C (scalar) |
| Debug and backtrace (debug.c, calltrace.c, bug.h) | asm | asm | None; generic behaviour |
| Cache-line and compiler macros | Tuned | Tuned | Defaults |

Net: portable C with no tuned code; no ISA extension is used. Crypto and regex JIT are provided by external libraries (Section 9).

## 5. Build System, Cross-Compilation, and Toolchain

Build system: GNU make only (no CMake, no Dockerfile, no BUILDING.md). The only riscv64 build evidence is [cross-zoo.yml](https://github.com/haproxy/haproxy/blob/master/.github/workflows/cross-zoo.yml). Packages (ubuntu-latest, apt):

```
sudo apt-get -yq --force-yes install gcc-riscv64-linux-gnu libc6-dev-riscv64-cross
```

SSL dependency (the `linux64-riscv64` value is an OpenSSL Configure target used by scripts/build-ssl.sh, not a HAProxy TARGET):

```
QUICTLS_EXTRA_ARGS="--cross-compile-prefix=riscv64-linux-gnu- linux64-riscv64" QUICTLS_VERSION=openssl-3.1.7+quic scripts/build-ssl.sh
```

HAProxy build, verbatim from the workflow:

```
make ERR=1 CC=riscv64-linux-gnu-gcc TARGET=linux-glibc USE_LIBCRYPT= USE_OPENSSL=1 USE_QUIC=1 USE_PROMEX=1 SSL_LIB=${HOME}/opt/lib SSL_INC=${HOME}/opt/include ADDLIB="-Wl,-rpath,${HOME}/opt/lib"
```

A reduced form without SSL, `make -j$(nproc) TARGET=linux-glibc CC=riscv64-linux-gnu-gcc USE_LIBCRYPT=`, is a reduction of the workflow command and not a documented riscv64 command.

Toolchain (INSTALL section 3): GNU make >= 3.80; GCC >= 4.7 (tested up to 16; older versions unsupported because mt_list uses C11-like atomics); Clang >= 3.0 (tested up to 21). No riscv64-specific minimum is documented. The effective minimum is the first compiler with RISC-V support (inference). `USE_LIBCRYPT=` is the only riscv64-specific flag in CI; the reason is not stated (likely no libcrypt in the cross sysroot, inference). `USE_LIBATOMIC=1` adds -latomic; INSTALL shows `ADDLIB=-latomic` only for an ARM example.

QEMU: no QEMU reference exists in the repo. Known build failures: none found. The generic cross-compile guidance is in INSTALL (CC, V=1, ADDINC, ADDLIB, per-library paths); INSTALL's -march suggestions include none for RISC-V.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

Feature matrix (from the evidence available):

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Core proxying (portable C) | Yes | Yes | Builds (CI cross-compile); runs per distro packages and the 2022 reg-test run under QEMU |
| TLS / QUIC | Yes | Yes | Cross-built with quictls 3.1.7+quic in CI; runtime not tested in CI |
| PCRE2 JIT | Yes | Yes | Not evidenced here |
| Tuned atomics | asm | asm | Compiler builtins |

Functional gaps: none found. Performance gaps: no benchmark data found. Data not available: published HAProxy riscv64 benchmarks. The only performance-relevant evidence is qualitative: on riscv64 the packed load compiles to byte-wise loads and shifts, so per-byte checks can be faster (maintainer comment in #2545). Security hardening gaps: none found. NaN / floating-point: not applicable; no findings.

## 7. CI/CD Infrastructure

riscv64 CI exists only as a cross-compile build: [.github/workflows/cross-zoo.yml](https://github.com/haproxy/haproxy/blob/master/.github/workflows/cross-zoo.yml), workflow "Cross Compile", lines 51-54. Triggers: `schedule: cron "0 2 * * *"` (daily 02:00 UTC) and `workflow_dispatch`; no push or pull_request trigger. Runner: `ubuntu-latest` (x86_64). No riscv64 runner, no QEMU, no self-hosted runner, no tests run. Job gate: `github.repository_owner == 'haproxy' || github.event_name == 'workflow_dispatch'`. The matrix has 14 entries (i686, aarch64, alpha, armel, armhf, hppa x2, m68k x2, ppc64le, riscv64, s390x, sh4, sparc64).

Discrepancies: the file's last touching commit is reported as e2fd957 (2026-12-03) in one source and d6456ce1b (2026-11-10) in another; the first may be a HEAD-adjacent commit that did not edit the file. The introducing commit title says "monthly" while the schedule is now daily. Other CI: 17 workflow files, only cross-zoo.yml mentions riscv; no .gitlab-ci.yml, Jenkinsfile or .cirrus.yml; .travis.yml runs ppc64le, arm64-graviton2 and s390x on cron only. RISE runners are not used by upstream. Not verified: the Actions run history, so whether the riscv64 job currently passes is unknown.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Native runner | ubuntu-latest and others | Travis arm64-graviton2 (cron) | None |
| QEMU | No | No | No |
| Cross build | n/a | cross-zoo | cross-zoo |
| Tests executed | Yes | Yes (cron) | No |
| Trigger | push/PR and schedule | cron | nightly and manual |

## 8. Distribution and Release Status

Upstream publishes source tarballs, no binaries. No PyPI package exists: [pypi.org/pypi/haproxy/json](https://pypi.org/pypi/haproxy/json) and /simple/haproxy/ returned HTTP 404 (python3-haproxy and libhaproxy have 0 results in Ubuntu resolute riscv64 per Launchpad). The RISE wheel index at gitlab.com has no haproxy entry (404).

Distro riscv64 packages:

| Channel | Evidence | Status |
|---|---|---|
| Ubuntu 26.04 resolute | [packages.ubuntu.com](https://packages.ubuntu.com/resolute/riscv64/haproxy) shows haproxy 3.2.9-1ubuntu2, riscv64; Launchpad lists 3.2.9-1ubuntu2 Published (2026-02-25) and later updates superseded | Verified |
| Ubuntu noble | [package page](https://packages.ubuntu.com/cs/noble/riscv64/haproxy) | Listing only [NEEDS VERIFICATION] |
| Alpine | [pkgs.alpinelinux.org](https://pkgs.alpinelinux.org/package/edge/main/riscv64/haproxy), v3.20 to edge | Listing only [NEEDS VERIFICATION] |
| Debian ports | unofficial riscv64 port, 2.8.1 listed; Debian sid has 3.4.9-1 but riscv64 build status not shown | [NEEDS VERIFICATION] |
| Rocky 10 | haproxy 3.0.5 debug RPMs mirrored | [NEEDS VERIFICATION] |
| Docker Hub | [riscv64/haproxy](https://hub.docker.com/r/riscv64/haproxy/tags), tags include 3.4-dev and 2.6, pushed by "doiriscv64" | Third-party [NEEDS VERIFICATION] |
| Launchpad PPA | vbernat haproxy-3.0, riscv64 build of 3.0.1 on noble | [NEEDS VERIFICATION] |
| Arch Linux RISC-V | Not confirmed (no package found) | Unverified |

The Ubuntu resolute version 3.2.9-1ubuntu2.2 security entry shows as Superseded, so a later update may exist; not confirmed. To get a working binary today: `apt install haproxy` on Ubuntu 26.04 riscv64, or the distro equivalents; otherwise build from source as in Section 5.

## 9. Dependencies

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| GCC | build-dependency, critical | Cross-zoo uses gcc-riscv64-linux-gnu from Ubuntu | Not evidenced | Distro packages [NEEDS VERIFICATION] | Not investigated |
| GNU make | build-dependency, critical | Used in CI on x86_64 host; native riscv64 not evidenced | Not evidenced | Not evidenced | Not investigated |
| glibc | runtime-dependency, critical | Debian/Ubuntu ship riscv64 libc; cross-zoo uses libc6-dev-riscv64-cross | Not evidenced | Unverified | None known |
| OpenSSL | runtime-dependency, critical | Builds (quictls 3.1.7+quic cross-built in CI) | Partial: openssl #30880 open (test_lhash flaky on linux-riscv64 CI); #22166 closed (SSL tests failing at high HARNESS_JOBS on riscv64) | Source releases; Ubuntu libssl3t64 unverified | openssl #25334 open (_zknd and _zkne must both be present to speed up AES), #20980 open (AES without Zkn not constant time); 22 riscv issues found |
| PCRE2 | runtime-dependency, critical | Not evidenced here; Ubuntu libpcre2-8-0 unverified | Not evidenced | Not evidenced | 0 hits for riscv64 issues in PCRE2Project/pcre2; JIT backend is a key risk, see project-reports/pcre2.md |
| zlib | runtime-dependency, optional | Package exists (zlib1g 1:1.3.dfsg+really1.3.1-1ubuntu3.2 in resolute riscv64) | Not evidenced | Ubuntu package exists | 0 hits for madler/zlib; HAProxy defaults to the bundled SLZ |
| Lua | runtime-dependency, optional | Not evidenced; liblua5.4-0 unverified | Not evidenced | Not evidenced | Not investigated |
| jemalloc | runtime-dependency, optional | Not evidenced | Not evidenced | Not evidenced | Optional allocator, not a USE_ option |
| aws-lc | runtime-dependency, optional | Not evidenced | Not evidenced | Not evidenced | 1 hit, #3691 closed (GCC warning) |
| wolfSSL | runtime-dependency, optional | RISC-V assembly exists | Not evidenced | Not evidenced | #10515, #10525, #7943 closed (3 hits) |
| LibreSSL | runtime-dependency, optional | Not evidenced | Not evidenced | Not evidenced | Not investigated |
| libatomic | runtime-dependency, critical | Makefile detects whether needed (USE_LIBATOMIC); no riscv64 page text seen for libatomic1 | n/a | Not evidenced | RISC-V needs libatomic for single-byte atomics per commit 70c268b4d |
| VTest | test-dependency, optional | Not evidenced | reg-tests ran on QEMU riscv64 in 2022 (#1871) | Not evidenced | Not investigated |

Additional dependencies: SLZ (bundled in-tree compression, default, pure C); libcrypt (CI disables it with `USE_LIBCRYPT=`); QuicTLS (used in CI); DeviceAtlas, 51Degrees and WURFL (optional device detection, proprietary or niche, not investigated).

Deep dive: OpenSSL is the highest-risk dependency for crypto (open Zkn/AES issues, flaky test), and PCRE2 JIT carries risk because it has a per-architecture backend; neither was verified on riscv64. Not verified: riscv64 availability of libssl3t64, libpcre2-8-0, liblua5.4-0 and libc6 in Ubuntu [NEEDS VERIFICATION].

## 11. Known Bugs and Active Issues

No open riscv64 issues or PRs upstream. As of 2026-12-04, matches for `riscv`, `riscv64` and `risc-v` on haproxy/haproxy are 2 closed issues and 0 PRs; commit matches are 0 but may under-index.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#2545](https://github.com/haproxy/haproxy/issues/2545) | Optimised code in h1.c doesn't do what it says it does | Closed 2024-07-05 (status: fixed) | Low for RISC-V | Generic bug in the SWAR loop (0x24267E80 wrongly skipped); fix tested on riscv64 and others; 8 comments not read [NEEDS VERIFICATION] |
| [#1871](https://github.com/haproxy/haproxy/issues/1871) | HAPROXY_TEST_TIMEOUT does not seem to have an effect in reg-tests | Closed 2023-01-23 (works as designed) | Low | VTest timeout, not HAProxy; fix `--vtestparams '"-t 60"'`; slowness from QEMU |

Correctness bugs specific to RISC-V: none found. Not verified: the two issue descriptions against the full issue threads [NEEDS VERIFICATION].

## 12. Objections and Upstream Blockers

Stated objections: none to RISC-V. The maintainer rejected a memcpy-based unaligned load in #2545 for all architectures (gcc 13.2 emits a real call on MIPS and RISC-V 64). Technical blockers: none found. Organizational blockers: no riscv64 runner in upstream CI, and HAProxy Technologies is not a RISE member. Acceptance probability: not stated by any source; the portability-first contribution policy and the existing cross-zoo entry suggest low resistance to RISC-V CI changes (inference, [NEEDS VERIFICATION]).

## 13. Readiness Assessment

- **Color:** yellow (build-only-ci)
- **Release provider:** distro

Justification: upstream CI builds riscv64 but never runs it. [cross-zoo.yml](https://github.com/haproxy/haproxy/blob/master/.github/workflows/cross-zoo.yml) (lines 51-54) is a nightly and manual x86_64 cross-compile with gcc-riscv64-linux-gnu, with no native runner, no QEMU and no tests, which is build-only by the CI evidence rule. HAProxy is a portable-C load balancer, not an optimization-purpose project. The riscv64 release is not published by upstream: it comes from distros, namely [Ubuntu 26.04 resolute haproxy 3.2.9](https://packages.ubuntu.com/resolute/riscv64/haproxy), Alpine, Debian-ports and Rocky.

Pending work: no open riscv64 PRs or issues upstream (0 PRs; the only 2 issues, #2545 and #1871, are closed and incidental). RISE involvement is indirect: [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels) builds a patched ray-haproxy 2.8.25 riscv64 wheel on the RISE `ubuntu-24.04-riscv` runner. That repackages the Ray project's HAProxy wheel and is not upstream HAProxy. The grade would move to blue if the cross-zoo riscv64 job ran the test suite or the reg-tests natively or under QEMU, and to green if upstream also published riscv64 artifacts. Caveat: the cross-zoo run history is not verified.

## 14. Investment Analysis

Existing RISE work: ray-haproxy 2.8.25 riscv64 wheel (patched, `patched: true`, release tag `ray-haproxy-v2.8.25-20261002073722`, wheel `ray_haproxy-2.8.25-py3-none-manylinux_2_39_riscv64.whl`) built in `quay.io/pypa/manylinux_2_39_riscv64` on `ubuntu-24.04-riscv` by the workflow build-ray-haproxy.yml. Patches by Ludovic Henry (all `Upstream-Status: Inappropriate`, 2026-09-28 and 2026-10-01): add riscv64 to build-haproxy-dist.sh with PCRE2 and JIT (0001), verify-vendoring.sh riscv64 ELF support (0002), THIRD_PARTY_LICENSES note (0003), link above mmap_min_addr with `-Wl,-Ttext-segment=0x200000` to avoid SIGSEGV (0004), vendor OpenSSL 3.0.15 (0005). No RISE funding information or upstream HAProxy contributions were found. This covers the Ray wheel packaging only, so it is not sized below.

### 14.1 Functional Enablement

No functional gap found; the code is portable C. Work: validate runtime on native riscv64 (build plus reg-tests) with OpenSSL and PCRE2 JIT, since only cross-compilation is evidenced. Estimates are my sizing, not sourced.

### 14.2 Performance Optimization

No benchmarks exist, so the gap is unmeasured. Work: benchmark against arm64 on comparable hardware, then evaluate riscv64 branches for atomics, unaligned loads and SLZ/SHA-1 hot paths. Upstream CONTRIBUTING rejects assembly without a portable fallback, so intrinsic or C-level changes are the likely route.

### 14.3 CI/CD Infrastructure

Upstream could add a native job on the RISE runner or a QEMU job running reg-tests with `--vtestparams '"-t 60"'`, which would move the grade to blue. Also check the cross-zoo run history for the riscv64 entry.

### 14.4 Ecosystem Enablement

Distro packages exist; verify the remaining dependencies (PCRE2 JIT, Lua, jemalloc, aws-lc, wolfSSL, LibreSSL) on riscv64.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Native riscv64 build and reg-test run with OpenSSL and PCRE2 JIT; triage failures | 2 | RISE / distro maintainers | High |
| Performance | Benchmark vs arm64, profile atomics and hash/compression paths | 3 | Chip vendor | Medium |
| CI/CD | Add native or QEMU riscv64 job with reg-tests to upstream CI (RISE runner) | 2 | Upstream with RISE | High |
| CI/CD | Review cross-zoo run history for riscv64 | 0.2 | Chip vendor | Low |
| Ecosystem | Verify optional dependencies (Lua, jemalloc, aws-lc, wolfSSL, LibreSSL) on riscv64 | 1 | RISE | Low |

## 15. References

- [haproxy/haproxy repository](https://github.com/haproxy/haproxy)
- [HAProxy homepage](https://www.haproxy.org/)
- [cross-zoo.yml](https://github.com/haproxy/haproxy/blob/master/.github/workflows/cross-zoo.yml)
- [Issue #2545](https://github.com/haproxy/haproxy/issues/2545)
- [Issue #1871](https://github.com/haproxy/haproxy/issues/1871)
- [haproxy releases page](https://github.com/haproxy/haproxy/releases)
- [Ubuntu resolute riscv64 haproxy](https://packages.ubuntu.com/resolute/riscv64/haproxy)
- [Ubuntu noble riscv64 haproxy](https://packages.ubuntu.com/cs/noble/riscv64/haproxy)
- [Alpine riscv64 haproxy](https://pkgs.alpinelinux.org/package/edge/main/riscv64/haproxy)
- [Docker Hub riscv64/haproxy](https://hub.docker.com/r/riscv64/haproxy/tags)
- [PyPI haproxy JSON (404)](https://pypi.org/pypi/haproxy/json)
- [RISE members](https://riseproject.dev/members/)
- [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels)
- [RISE blog feed](https://riseproject.dev/feed/)
