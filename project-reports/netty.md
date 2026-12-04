---
title: Netty
parent: Project Reports
color: yellow
dependencies:
  - name: OpenJDK
    relation: runtime-dependency
    criticality: critical
  - name: Maven
    relation: build-dependency
    criticality: critical
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: autoconf
    relation: build-dependency
    criticality: critical
  - name: automake
    relation: build-dependency
    criticality: critical
  - name: GNU Libtool
    relation: build-dependency
    criticality: critical
  - name: GNU make
    relation: build-dependency
    criticality: critical
  - name: liburing
    relation: runtime-dependency
    criticality: optional
  - name: netty-tcnative
    relation: runtime-dependency
    criticality: optional
  - name: Brotli4j
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="netty" %}

# Netty

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** yellow<br/>
**Scope:** RISC-V (riscv64/linux) support status for Netty<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Netty is a Java asynchronous network application framework (repository: [netty/netty](https://github.com/netty/netty), homepage: [netty.io](https://netty.io/)). It is a Maven project with no CMake, setup.py, go.mod or Cargo build. README system requirements are Java 8 or newer; the io_uring transport needs Java 9 or newer. The core is pure Java (Unsafe, VarHandle, NIO). Optional JNI transports provide Linux epoll, Linux io_uring and unix-common support; these are built with hawtjni-maven-plugin (autotools configure and make) and maven-antrun-plugin.

Governance: no foundation. [netty.io](https://netty.io/) names no foundation, governance model or maintainer list and credits "The Netty project". License is Apache License 2.0. The repository has no MAINTAINERS, OWNERS, CODEOWNERS, PLATFORMS.md or SUPPORT.md. No sponsors page was found (netty.io/wiki/sponsors.html and netty.io/sponsor.html do not exist).

Corporate maintainers: inferred from git author email domains only, no official list exists. Commits since 2024-12-01: Norman Maurer (apple.com address) 796, Chris Vest (apple.com address) 293, Jonas Konrad (oracle.com address) 74, plus a project bot and individual contributors. [NEEDS VERIFICATION: affiliation inferred from email domain.]

Netty is not a RISE member. The [RISE members page](https://riseproject.dev/members/) lists Premier members Alibaba Damo, Google, MediaTek, NVIDIA, Qualcomm, Red Hat, SiFive, Tenstorrent and General members Akeana, Andes, ESWIN, BOSC, Canonical, Douyin Vision, ISCAS, Microchip, NextSilicon, Quintauris, SpacemiT, ZTE; Netty, Oracle and Apple are absent.

Community culture on new ports: the first riscv64 port was submitted by a community contributor and merged through the normal PR flow after review by three maintainers and contributors. No resistance to the port was found. The project later demoted the riscv64 CI job from per-PR to nightly because of cost (see Section 7).

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2023-10-25 | Issue #13667 "Add support for RISC-V" opened by luhenry. Maintainer chrisvest notes NIO and JDK SSL providers are pure Java and should already work. | [issue 13667](https://github.com/netty/netty/issues/13667) |
| 2023-10-27 | PR #13670 "Add support for RISC-V" opened; depends on unreleased Brotli4j 1.13.0 | [PR 13670](https://github.com/netty/netty/pull/13670) |
| 2023-11-22 | epoll linux-riscv64 build fixed (detected arch was misreported); CI passed | [PR 13670](https://github.com/netty/netty/pull/13670) |
| 2023-12-11 | PR #13670 merged into 4.1 by chrisvest, commit [ade1223dd3](https://github.com/netty/netty/commit/ade1223dd31d32e5ea0288b8a0f0fd148e231d0f); #13667 closed | [PR 13670](https://github.com/netty/netty/pull/13670) |
| 2023-12-13 | netty-transport-native-epoll 4.1.103.Final linux-riscv64 jar (35705 bytes) on Maven Central | [Maven Central](https://repo1.maven.org/maven2/io/netty/netty-transport-native-epoll/4.1.103.Final/) |
| 2024-06-13/14 | PR #14121 adds transport-native-io_uring to docker compose files (commit date 06-13 in clone, 06-14 in PR data; discrepancy not resolved) | [PR 14121](https://github.com/netty/netty/pull/14121) |
| 2024-07-03 | PR #14157 adds missing riscv64 profile (4.2.0.Alpha2) | [PR 14157](https://github.com/netty/netty/pull/14157) |
| 2025-03-28 | PR #14969 io_uring transport documented as working on riscv64 (4.2.0.Final) | [PR 14969](https://github.com/netty/netty/pull/14969) |
| 2025-04-23 | Commit "We don't produce quic artifacts for risc" (#15069) | git log of netty/netty clone |
| 2025-05-15 | PR #15185 moves riscv64 build to nightly job (4.2.2.Final, 4.1.122.Final backport) | [PR 15185](https://github.com/netty/netty/pull/15185) |
| 2026-03-02 | PR #16382 fixes riscv64 build for Netty 5 (needs OpenJDK 25); on 5.0 branch, not in any tagged release | [PR 16382](https://github.com/netty/netty/pull/16382) |
| 2026-10-23 | PR #18057 fixes 5.0 deploy workflow, stages all platforms again | [PR 18057](https://github.com/netty/netty/pull/18057) |

Key contributors: Ludovic Henry (luhenry, personal email address; employer not stated in any source read), Chris Vest, Norman Maurer, mkurz (io_uring riscv64 documentation), Kichura (reviewer). RISE tracks the work as [language-runtimes-wg#50 "Port io.netty:*"](https://github.com/riseproject-dev/language-runtimes-wg/issues/50), labels upstream:complete and lang:java, closed as completed, milestone 2023H2. The 2026 dates on that issue appear to come from a repository migration [NEEDS VERIFICATION].

Fully upstream: yes. All riscv64 code and CI are in netty/netty. Discrepancy: the earliest tag containing commit ade1223dd3 in the clone is netty-4.1.102.Final, while the PR milestone is 4.1.103.Final; the first release carrying the change is unverified. The LF RISE wiki pages are inconsistent (one marks development COMPLETED 2H23, others ongoing); Not verified: the wiki's primary content [NEEDS VERIFICATION].

## 3. Upstream Support Tier

No formal tier or platform-support policy exists (no PLATFORMS.md, SUPPORT.md or docs page; the [requirements wiki page](https://netty.io/wiki/requirements.html) has no platform tiers or RISC-V text). De facto status: best-effort, below x86_64 and aarch64, based on the demotion of the riscv64 CI to nightly under QEMU. [NEEDS VERIFICATION: inference from CI configuration, no maintainer statement.]

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Per-PR CI | Yes (ci-pr.yml, ci-build.yml) | Data not available: aarch64 CI jobs not verified | No; no riscv reference in ci-pr.yml or ci-build.yml |
| Nightly or scheduled CI | Data not available | Data not available | Yes, [ci-build-riscv64.yml](https://github.com/netty/netty/blob/4.2/.github/workflows/ci-build-riscv64.yml), QEMU, build plus NativeLoadingTest |
| Official native jars on Maven Central | Yes (linux-x86_64) | Yes (linux-aarch_64) | Yes (linux-riscv64) for epoll and io_uring in 4.2.21.Final; epoll in 4.1.141.Final |
| Release staging in workflows | Yes | Yes | Yes (cross-compile-riscv64-stage-release) |

Source for Maven classifiers: [epoll 4.2.21.Final listing](https://repo1.maven.org/maven2/io/netty/netty-transport-native-epoll/4.2.21.Final/). Netty 5.0.0.Alpha2 (latest in epoll maven-metadata) has no riscv64 epoll jar in its listing [NEEDS VERIFICATION: single source].

## 4. Technical Architecture and RISC-V-Specific Subsystems

Netty has almost no architecture-specific code. A search of a clone at commit 0762ad811d (2026-12-04) found no arch/riscv directory, no .S, .s or .asm files, no RVV, vfloat, riscv_vector or Zba/Zbb references, no JIT backend and no SIMD dispatch for any architecture. riscv-specific source is about 4 lines of C guard and 1 Java switch case.

| Component | amd64 | arm64 | riscv64 | Quality |
|---|---|---|---|---|
| epoll busy-wait `cpu_relax()` in netty_epoll_native.c (~line 433) | `pause` | `isb` | `pause` only if `__riscv_zihintpause` is defined at compile time; otherwise empty body | Inline asm with scalar no-op fallback; Zihintpause |
| lstat fast path in netty_unix_socket.c (lines 30, 75-85) | Raw `newfstatat` syscall | Same | Same, guarded by `__riscv && __riscv_xlen == 64` | Complete, no ISA extension |
| os.arch mapping in PlatformDependent.java (~line 1892) | x86_64 | aarch_64 | riscv64 | Complete |
| SYS_recvmmsg / SYS_sendmmsg fallback numbers (netty_epoll_native.c lines 96-126) | 299 / 307 | -1 branch | -1 branch | Scalar fallback; runtime handling of -1 not verified |
| Java unaligned-access fallback (PlatformDependent0.java:407) | x86 regex matches | Not matched | Not matched, falls to unaligned=false | Conservative, only used when the JDK query fails |
| SIMD or vector intrinsics | None | None | None | Not applicable |

No stubs or riscv TODO/FIXME were found in the native C and H files. Single-source evidence (one code review); nothing was built or run [NEEDS VERIFICATION for runtime behavior].

## 5. Build System, Cross-Compilation, and Toolchain

Cross-compile build (service cross-compile-riscv64-build in [docker-compose.ubuntu-20.04.cross.yaml](https://github.com/netty/netty/blob/4.2/docker/docker-compose.ubuntu-20.04.cross.yaml), image built from docker/Dockerfile.cross_compile_riscv64, repo mounted at /code):

    ./mvnw -B -ntp -Plinux-riscv64 -pl transport-native-unix-common,transport-native-epoll,transport-native-io_uring -am clean package -DskipTests=true -Drevapi.skip=true -Dcheckstyle.skip=true -Dforbiddenapis.skip=true

Documented in docker/README.md as `docker compose -f docker/docker-compose.ubuntu-20.04.yaml run cross-compile-riscv64-build`; that file name is stale, the file in the repo is docker-compose.ubuntu-20.04.cross.yaml.

Toolchain: Ubuntu 20.04 amd64 base image with gcc-riscv64-linux-gnu, autoconf, automake, libtool, make, libaio-dev, libssl-dev, openjdk-11-jdk-headless. No GCC or Clang minimum is documented; the repo pins no GCC version (focal ships GCC 9.x, which is an inference). Why: a pom comment states RISC-V toolchains are much more recent than the x86_64 ones and are unavailable on CentOS, so a Debian-based host was chosen. The epoll profile enforcer requires a linux-x86_64 build host and /etc/debian_version containing "bullseye/sid" (Ubuntu 20.04, glibc 2.31, qualifies). CFLAGS include `-Werror`, so newer compiler warnings are fatal.

Profile settings: linux-riscv64 profiles exist in the epoll, io_uring and unix-common poms (`--host=riscv64-linux-gnu`, `CC=riscv64-linux-gnu-gcc`, library name netty_transport_native_epoll_riscv64, OSGi `processor=riscv64`). Root pom profile `riscv64` (activated on linux/riscv64 hosts) sets corretto.classifier=linux-x86_64, an intentionally invalid classifier so the native load fails and those tests skip.

Emulated native build: the nightly job runs in QEMU through [uraimo/run-on-arch-action@v3](https://github.com/uraimo/run-on-arch-action) (arch riscv64, distro ubuntu20.04, openjdk-11):

    JAVA_HOME=/usr/lib/jvm/java-11-openjdk-riscv64 ./mvnw -V -B -ntp -pl testsuite-native -am clean package -DskipTests=true -Dcheckstyle.skip=true -DskipNativeTestsuite=false -Dtcnative.classifier=

Netty 5 needs Java 25; the riscv64 build failed on the 5.0 branch with Java 11 until [PR 16382](https://github.com/netty/netty/pull/16382). Known build failure from the port: epoll arch misdetection (os.detected.arch) fixed during PR 13670. No other riscv64 build bug reports were found.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| NIO transport, JDK SSL provider | Yes | Yes | Yes (pure Java, per maintainer comment in [#13667](https://github.com/netty/netty/issues/13667)) |
| Native epoll transport | Yes | Yes | Yes |
| Native io_uring transport | Yes | Yes | Yes (kernel 5.14 or later, CONFIG_IO_URING=y) |
| netty-tcnative (BoringSSL static) | Yes | Yes | No riscv64 artifact; JDK TLS provider fallback |
| QUIC native | Data not available: only a commit stating quic artifacts are not produced for riscv | Data not available | Not produced (commit #15069) |
| Brotli (Brotli4j) | Yes | Yes | Yes (native-linux-riscv64) |
| lz4-java JNI | Yes | Yes | No; pure Java fallback |
| zstd-jni | Yes | Yes | Yes |

Functional gaps: netty-tcnative native TLS, Conscrypt native provider, lz4-java JNI, native QUIC on riscv64. Performance gaps: no performance data. No riscv64 performance issues were found. Data not available: riscv64 vs arm64 benchmarks. Netty has no SIMD code on any architecture, so no vector delta applies to Netty itself. Security hardening gaps: Data not available: not verified. NaN or floating-point semantics issues: none found (no matching issues in netty/netty).

## 7. CI/CD Infrastructure

riscv64 CI exists: [ci-build-riscv64.yml](https://github.com/netty/netty/blob/4.2/.github/workflows/ci-build-riscv64.yml), "Build project on RiscV 64", job linux-riscv64-verify-native, 96 lines. Triggers: push to branch 4.2 only, cron `30 1 * * *` (daily 01:30 UTC), workflow_dispatch; no pull_request trigger. Runner: ubuntu-latest (x86_64) with QEMU emulation; no native riscv64 hardware and no RISE runners (PR 13670 used cross-compilation). Scope: builds testsuite-native and the native modules, runs NativeLoadingTest only, "enough to ensure we can load the native module on riscv64". The command passes -DskipTests=true; the testsuite-native pom sets surefire skipTests to ${skipNativeTestsuite}, so the load test probably still runs (inference, Maven not run) [NEEDS VERIFICATION]. The full unit and integration suite is not run on riscv64. The 4.2 workflow uses openjdk-11; coverage of the 5.0 branch copy was not verified.

Rationale for nightly ([PR 15185](https://github.com/netty/netty/pull/15185)): the emulated build is very slow, takes too much time from PR builds and rarely finds regressions.

Cross-compile staging (build only, no execution): ci-deploy.yml (push to 4.2, cron `30 1 * * 1`, dispatch), ci-release.yml, ci-release-4.2.yml, ci-release-5.yml, using cross-compile-riscv64-stage-snapshot or -stage-release services on ubuntu-22.04.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Per-PR tests | Yes | Data not available | No |
| Scheduled tests | Data not available | Data not available | Nightly QEMU build plus native load test |
| Hardware | GitHub-hosted x86_64 | Data not available | QEMU on x86_64 |
| Full test suite | Yes | Data not available | No |
| Release staging | Yes | Yes | Yes (cross-compiled) |

Source: the workflow files in netty/netty; PR #16382 and #15185 are consistent with them.

## 8. Distribution and Release Status

Maven Central (upstream): linux-riscv64 classifier jars exist for netty-transport-native-epoll 4.1.103.Final (35705 bytes, 2023-12-13), 4.2.7.Final (37684 bytes, 2025-10-14), 4.2.21.Final and 4.1.141.Final, and netty-transport-native-io_uring 4.2.21.Final ([listing](https://repo1.maven.org/maven2/io/netty/netty-transport-native-io_uring/4.2.21.Final/)). Latest metadata is 5.0.0.Alpha2 with no riscv64 epoll jar in its listing. Core artifacts are pure Java and platform independent.

GitHub releases: latest shown are netty-4.2.21.Final and 4.1.141.Final (16 Nov). Each has 2 assets whose names are not known. Data not available: asset filenames.

PyPI: the package "netty" is an unrelated game-networking library (0.1 sdist only); not a Netty channel. The RISE GitLab index lists only that same sdist.

Distros: Ubuntu 26.04 (resolute) packages libnetty-java 1:4.1.48-16 (arch all, very old) and libnetty-tcnative-jni 2.0.28-1build5 with a riscv64 build; this rests on a single source [NEEDS VERIFICATION]. Debian libnetty-java is arch all (4.1.48 in testing, 4.1.140-1 in unstable). Arch Linux RISC-V: Data not available.

User action: add netty-transport-native-epoll or -io_uring with classifier linux-riscv64 from Maven Central (4.1.103.Final or later, 4.2.x for io_uring), or use NIO without native jars. For TLS use the JDK provider.

## 9. Dependencies

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| OpenJDK | runtime-dependency, critical | Installed as openjdk-11-jdk in the QEMU riscv64 Ubuntu 20.04 CI; Netty 5 needs OpenJDK 25 (PR 16382) | Used by the nightly QEMU job | Available in distro per the CI install step | Data not available: OpenJDK riscv64 port status not verified |
| Maven | build-dependency, critical | Installed via apt in the QEMU job; also uses ./mvnw wrapper | Used in nightly job | Pure Java | Data not available |
| GCC | build-dependency, critical | Cross-compiler gcc-riscv64-linux-gnu on amd64 Ubuntu 20.04 host | Not applicable | Not applicable | Data not available |
| autoconf | build-dependency, critical | Installed in cross-compile image and QEMU job | Used in nightly job | Not applicable | Data not available |
| automake | build-dependency, critical | Same as autoconf | Same | Not applicable | Data not available |
| GNU Libtool | build-dependency, critical | Same as autoconf | Same | Not applicable | Data not available |
| GNU make | build-dependency, critical | Same as autoconf | Same | Not applicable | Data not available |
| liburing | runtime-dependency, optional | Data not available: not mentioned in the findings (the Dockerfile installs libaio-dev, libc-dev, libssl-dev) | Data not available | Data not available | Data not available |
| netty-tcnative | runtime-dependency, optional | No linux-riscv64 jar (BoringSSL static: linux-x86_64, linux-aarch_64, osx, windows only, 2.0.86.Final); Ubuntu libnetty-tcnative-jni 2.0.28 has riscv64 | None; Netty CI sets tcnative.classifier empty | No | No riscv64 issue (0 issues in netty/netty-tcnative); Netty falls back to JDK TLS |
| Brotli4j | runtime-dependency, optional | native-linux-riscv64 package exists (PRs #111, #112, Oct 2023); Netty depends on it from 1.13.0 | Not verified upstream | Yes (1.24.0 metadata release) | No issues found |

Additional dependencies from pom.xml research (versions from pom):

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| lz4-java 1.13.0 | LZ4 JNI | No JNI; pure Java fallback | None upstream | No riscv64 native | Open issues #215, #209; open PR #212 "Add JNI binding for Linux riscv64" (2023-07-04), unmerged |
| zstd-jni 1.5.7-7 | Zstandard JNI | Yes (PR #282) | QEMU CI added (#285, #286) | zstd-jni-1.5.7-7-linux_riscv64.jar on Maven Central | Issue #284 closed 2023-10-24 |
| jzlib 1.1.3 | Pure-Java zlib | Arch independent | Not applicable | Ubuntu libjzlib-java found | 0 riscv64 issues |
| JCTools 4.0.7 | Concurrent queues (Unsafe) | Arch independent | Not applicable | Ubuntu libjctools-java found | 0 riscv64 issues |
| BouncyCastle | Crypto, tests | Pure Java | Not applicable | Ubuntu libbcprov-java 1.80-3 found | 0 riscv64 issues |
| protobuf-java 3.25.9 | codec-protobuf | Java library | Data not available | Ubuntu libprotobuf-java 3.21.12 found | Data not available: issues not verified |
| Conscrypt 2.5.2 | Optional TLS provider | Uber jar natives believed absent for riscv64 [NEEDS VERIFICATION] | Netty skips tests when load fails | No Ubuntu package found | Data not available |
| Amazon Corretto Crypto Provider 2.5.0 | Native crypto, tests | No riscv64 native | Tests skipped via invalid classifier | No Ubuntu package | Data not available |
| zlib, OpenSSL (system) | Native libs | Ubuntu zlib1g and libssl3t64 found on riscv64 | Data not available | Distro | madler/zlib 0 riscv64 issues |

Deep dive on crypto: the only native TLS path (netty-tcnative BoringSSL) has no riscv64 artifact; the unverified item is whether BoringSSL itself supports riscv64 (see project-reports/boringssl.md). See status report at project-reports/netty-tcnative.md. Ubuntu results refer to the resolute riscv64 archive.

## 11. Known Bugs and Active Issues

No open riscv64-specific bugs were found. No issues matching riscv, riscv64 performance or bug were found; this does not prove absence [NEEDS VERIFICATION].

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#12737](https://github.com/netty/netty/issues/12737) | (jdk17.0.4) Could not initialize class PlatformDependent0 | Closed | Unknown | Matched "riscv64"; body not read, cause unverified |
| [#17997](https://github.com/netty/netty/issues/17997) | ci-verify-load.yml triggers on `main` | Open | Low | CI, not riscv specific |
| [#18575](https://github.com/netty/netty/pull/18575) | Seed the Maven caches from the default branch | Open PR | Low | CI, matched riscv64 incidentally |
| [#18600](https://github.com/netty/netty/pull/18600) | Update Maven plugins to remove deprecation warnings | Open PR | Low | CI, matched incidentally |
| [#16382](https://github.com/netty/netty/pull/16382) | Fix riscv64 build for Netty 5 | Merged 2026-03-02 | Medium | Build broke on Java 25 requirement |

Correctness bugs: none found. Data not available: riscv64 benchmark or numeric bug reports.

## 12. Objections and Upstream Blockers

Stated objections: none found. Maintainers approved #13670 (Kichura, normanmaurer, chrisvest) and merged the later riscv64 PRs. Technical blockers: lz4-java JNI PR #212 unmerged; no netty-tcnative riscv64 artifact; QEMU-only CI. Organizational blockers: no written support tier; riscv64 CI was demoted for cost reasons ([PR 15185](https://github.com/netty/netty/pull/15185)); no RISE native runner use. Acceptance probability for further riscv64 work: high based on the merge history of seven riscv64-related PRs; this is an inference [NEEDS VERIFICATION].

## 13. Readiness Assessment

- **Color:** yellow (build-only-ci)
- **Release provider:** upstream

Justification: Netty ships compiled JNI transports (epoll, io_uring, unix-common), so the Step 0 shortcut does not apply. Its only riscv64 CI, [ci-build-riscv64.yml](https://github.com/netty/netty/blob/4.2/.github/workflows/ci-build-riscv64.yml), runs nightly under QEMU with -DskipTests=true, builds the native modules and runs only NativeLoadingTest, which counts as build-only and gives yellow. Upstream publishes linux-riscv64 jars (for example [netty-transport-native-epoll 4.2.21.Final](https://repo1.maven.org/maven2/io/netty/netty-transport-native-epoll/4.2.21.Final/)), but publishing does not lift the grade above build-only CI. Confidence: medium.

Pending work: no open riscv64-specific PRs or issues were found. Upstream support was added by luhenry in PR #13670 (merged 2023-12-11) and tracked by RISE as [language-runtimes-wg#50](https://github.com/riseproject-dev/language-runtimes-wg/issues/50) (closed, upstream:complete). The build moved to nightly in #15185 and was fixed for Netty 5 in #16382. A job that runs the full test suite on riscv64, for example on RISE native runners (none used so far), would raise the grade to green. Dependency gaps that do not change the color: netty-tcnative has no riscv64 artifact, lz4-java PR #212 is unmerged, and Netty falls back to the JDK TLS provider and pure-Java lz4. The first release carrying #13670 (4.1.102 vs 4.1.103) is unverified.

## 14. Investment Analysis

RISE involvement checked first: RISE tracks Netty only through language-runtimes-wg#50 (closed, no assignees, no comments, no funding or runner mentions). No RISE blog post mentions Netty (39 posts from 2024-05-15 to 2026-11-23 were scanned; page 2 and other categories not checked). No riseproject-dev Netty repository exists. No funded work or RP number was found. Effort figures below are estimates by the author, not derived from the findings [NEEDS VERIFICATION].

### 14.1 Functional Enablement

Functional enablement of the core is complete. Remaining items: confirm riscv64 jars for the 5.0 line (epoll listing for 5.0.0.Alpha2 has none); review the unaligned-access fallback and the SYS_*mmsg -1 branch for riscv64.

### 14.2 Performance Optimization

No SIMD exists in Netty on any architecture and no riscv64 performance data exists. Work item: establish a riscv64 benchmark baseline on real hardware (data not available today). Compression JNI gaps (lz4-java) are the only identified performance-relevant gap.

### 14.3 CI/CD Infrastructure

Move the riscv64 job from QEMU to a RISE native runner and run the full test suite; extend to 5.0 and 4.1 branches (the workflow triggers on 4.2 only). This is the single change that would move the grade to green.

### 14.4 Ecosystem Enablement

Upstream lz4-java riscv64 JNI (PR #212 review and merge); a riscv64 netty-tcnative artifact (needs BoringSSL riscv64 verification first); Conscrypt riscv64 natives [NEEDS VERIFICATION].

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| CI | Full test suite on native riscv64 runner for 4.2 | 2-3 | RISE / Netty maintainers | High |
| CI | Extend riscv64 job to 5.0 and 4.1 branches | 1 | Netty maintainers | Medium |
| Functional | Verify and publish riscv64 jars for 5.0 line | 1 | Netty maintainers | Medium |
| Ecosystem | Land lz4-java riscv64 JNI (PR #212) | 1-2 | lz4-java / community | Medium |
| Ecosystem | netty-tcnative riscv64 artifact | 4-6 | netty-tcnative / community | Low |
| Performance | riscv64 benchmark baseline on hardware | 2 | Community | Low |

## 15. References

- [Netty repository](https://github.com/netty/netty)
- [Netty homepage](https://netty.io/)
- [Netty requirements wiki](https://netty.io/wiki/requirements.html)
- [Issue 13667 Add support for RISC-V](https://github.com/netty/netty/issues/13667)
- [PR 13670 Add support for RISC-V](https://github.com/netty/netty/pull/13670)
- [Commit ade1223dd3](https://github.com/netty/netty/commit/ade1223dd31d32e5ea0288b8a0f0fd148e231d0f)
- [PR 14121 io_uring in docker compose](https://github.com/netty/netty/pull/14121)
- [PR 14157 Add missing profile for riscv64](https://github.com/netty/netty/pull/14157)
- [PR 14969 io_uring works on riscv64](https://github.com/netty/netty/pull/14969)
- [PR 15185 Move the RiscV 64 build to a nightly job](https://github.com/netty/netty/pull/15185)
- [PR 16382 Fix riscv64 build for Netty 5](https://github.com/netty/netty/pull/16382)
- [PR 18057 Fix the 5.0 deploy workflow](https://github.com/netty/netty/pull/18057)
- [Issue 12737](https://github.com/netty/netty/issues/12737)
- [Issue 17997](https://github.com/netty/netty/issues/17997)
- [PR 18575](https://github.com/netty/netty/pull/18575)
- [PR 18600](https://github.com/netty/netty/pull/18600)
- [ci-build-riscv64.yml](https://github.com/netty/netty/blob/4.2/.github/workflows/ci-build-riscv64.yml)
- [docker-compose.ubuntu-20.04.cross.yaml](https://github.com/netty/netty/blob/4.2/docker/docker-compose.ubuntu-20.04.cross.yaml)
- [Maven Central netty-transport-native-epoll 4.1.103.Final](https://repo1.maven.org/maven2/io/netty/netty-transport-native-epoll/4.1.103.Final/)
- [Maven Central netty-transport-native-epoll 4.2.21.Final](https://repo1.maven.org/maven2/io/netty/netty-transport-native-epoll/4.2.21.Final/)
- [Maven Central netty-transport-native-io_uring 4.2.21.Final](https://repo1.maven.org/maven2/io/netty/netty-transport-native-io_uring/4.2.21.Final/)
- [RISE language-runtimes-wg issue 50 Port io.netty:*](https://github.com/riseproject-dev/language-runtimes-wg/issues/50)
- [RISE members](https://riseproject.dev/members/)
- [uraimo/run-on-arch-action](https://github.com/uraimo/run-on-arch-action)
- [FOSDEM 2024 Lessons from porting software to RISC-V](https://archive.fosdem.org/2024/events/attachments/fosdem-2024-2643-lessons-from-porting-software-to-risc-v-rise/slides/22566/Porting_SW_to_RISC-V_36O9iiV.pdf)
- [JCP State of OpenJDK on RISC-V](https://jcp.org/aboutJava/communityprocess/ec-public/materials/2024-04-24/JCP-State_of_OpenJDK_on_RISC-V.pdf)
- [Ubuntu package search for Netty (resolute)](https://packages.ubuntu.com/search?keywords=Netty&suite=resolute&searchon=names&section=all)
