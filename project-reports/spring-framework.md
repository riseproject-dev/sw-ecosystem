---
title: Spring Framework
parent: Project Reports
color: green
dependencies:
  - name: OpenJDK
    relation: runtime-dependency
    criticality: critical
  - name: Kotlin
    relation: build-dependency
    criticality: optional
  - name: Gradle
    relation: build-dependency
    criticality: critical
  - name: Netty
    relation: runtime-dependency
    criticality: optional
  - name: netty-tcnative
    relation: runtime-dependency
    criticality: optional
  - name: Reactor
    relation: runtime-dependency
    criticality: optional
  - name: Byte Buddy
    relation: test-dependency
    criticality: optional
  - name: GraalVM
    relation: runtime-dependency
    criticality: optional
  - name: Protocol Buffers
    relation: runtime-dependency
    criticality: optional
  - name: Tomcat
    relation: test-dependency
    criticality: optional
  - name: Jetty
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="spring-framework" %}

# Spring Framework

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** green<br/>
**Scope:** RISC-V (riscv64/linux) support status for Spring Framework<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Spring Framework ([repository](https://github.com/spring-projects/spring-framework), [homepage](https://spring.io/projects/spring-framework)) is a Java/Kotlin application framework. The checkout at HEAD ced0465 (2026-12-03) has version 7.1.1-SNAPSHOT in gradle.properties. Maven Central lists 7.1.0 as latest and release ([maven-metadata.xml](https://repo.maven.apache.org/maven2/org/springframework/spring-core/maven-metadata.xml)). The GitHub releases page lists v7.1.0 (19 Nov) and v7.0.11 (19 Nov, marked Latest) ([releases](https://github.com/spring-projects/spring-framework/releases)).

Technical nature: the project is pure JVM bytecode. A search of the shallow clone found 0 native source or binary files (*.c, *.cpp, *.h, *.S, *.so, *.dll, *.rs), 0 files with arch guards (`__riscv`, `__x86_64__`, `__aarch64__`), and 0 files naming aarch64, amd64 or x86_64. Its architecture support is inherited from the JDK.

Governance: no foundation membership. spring.io states no governance model, and the footer reads "Copyright (c) 2005 - 2026 Broadcom" ([spring.io](https://spring.io/projects/spring-framework)). The Spring team is stewarded by Broadcom; the employer is inferred from author email domains (842 commits since 2025-12-01 use @broadcom.com) [NEEDS VERIFICATION]. License is Apache License 2.0 (LICENSE file). Contributions use DCO (Signed-off-by), the CLA was dropped (CONTRIBUTING.md). Only "core committers" approve or reject PRs. No MAINTAINERS, CODEOWNERS or PLATFORMS.md file exists.

Top authors in the 2000-commit window (2024-11-18 to 2026-12-03): Sam Brannen 1214, Juergen Hoeller 698, Brian Clozel 519, Rossen Stoyanchev 445, Sebastien Deleuze 273, Stephane Nicoll 82.

Community stance on new ports: no statement exists in the repo or on the project pages. No platform or architecture policy appears on the [Spring Framework Versions wiki](https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-Versions), which covers only JDK and Jakarta EE baselines.

## 2. Port History and Upstreaming Timeline

There is no riscv64 port of Spring Framework to track, because there is no architecture-specific code.

| Date | Event | Source |
|---|---|---|
| 2024-04 | openEuler adds a riscv64-only `JAVA_TOOL_OPTIONS="-Xmx4096m"` block to its Spring 3.2.18 package (Gitee PR #51, merged; patch by Dingli Zhang, ISCAS). Downstream spec change only. | [Gitee PR #51 patch](https://gitee.com/src-openeuler/springframework/pulls/51.patch) |
| 2024-09-20 to 2024-10-03 | Issue #33575 opened and closed as not planned (`status: invalid`). The only "riscv64" text is a pasted Netty classifier line. False positive. | [#33575](https://github.com/spring-projects/spring-framework/issues/33575) |

First riscv commit: none found. `git log -i --grep='riscv|risc-v'` over 2000 commits (back to 2024-11-18) returned nothing. Commits before 2024-11-18 were not examined. A commit search on GitHub for "riscv" and "riscv64" found 0 results; not verified by a second route, so the local git result is the reliable one.

Key contributors with RISC-V involvement: none upstream. The only RISC-V-related contributor is the downstream openEuler author named above (ISCAS). Fully upstream: not applicable, since nothing is needed in the Spring tree.

## 3. Upstream Support Tier

No formal tier policy exists. The Spring wiki states a JDK baseline only: 7.x supports JDK 17 to 25+, with fully tested LTS releases 17, 21 and 25 ([wiki](https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-Versions)). No PLATFORMS.md exists.

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Formal tier | Not defined | Not defined | Not defined |
| CI | x86 GitHub-hosted ubuntu runners | None found (0 aarch64/arm64 matches in .github) | None (0 riscv matches in repo) |
| Official binaries | Platform-neutral jars on Maven Central | Same jars | Same jars |
| Release-blocking | n/a | n/a | n/a |

## 4. Technical Architecture and RISC-V-Specific Subsystems

Spring has no JIT, SIMD dispatch, crypto assembly, GC barriers or native code of its own. Grep for `os.arch`, `riscv64` and `aarch64` in .java and .kt files returned nothing. The single code-search hit for "rvv" is a binary OmniGraffle diagram (`framework-docs/modules/ROOT/assets/images/oxm-exceptions.graffle`), a false positive.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Hand-tuned arch code | none | none | none |
| C intrinsics | none | none | none |
| Scalar C fallback | no C in repo | no C in repo | no C in repo |
| Portable pure-Java/Kotlin code | full | full | full (runs on any riscv64 JDK 17+) |

ISA extensions (RVV, Zba, Zbb): not used and not applicable. The riscv64 code generation that matters is the JVM's, covered in the [OpenJDK report](project-reports/openjdk.md).

## 5. Build System, Cross-Compilation, and Toolchain

Build is Gradle via the wrapper (gradle-wrapper.properties uses gradle-9.9.3-bin.zip). There is no CMake, configure, toolchain file, Dockerfile or QEMU usage. BUILDING.md, INSTALL and docs/cross-compilation.md do not exist. No riscv64-specific build documentation exists.

Documented commands (CONTRIBUTING.md "Build from Source"):
- `./gradlew build` (compile, test, jars, distribution zips, docs)
- `./gradlew :spring-webmvc:test`
- `./gradlew :spring-core:check` (includes checkstyle)
- `./gradlew pTML -PskipDocs` (publishToMavenLocal without docs)

Toolchain: .sdkmanrc pins `java=25.0.5.0+11-librca`. JavaConventions.java sets DEFAULT_LANGUAGE_VERSION 25 (compile toolchain) and DEFAULT_RELEASE_VERSION 17 (bytecode target), so artifacts run on Java 17+. Kotlin version is 2.4.21. `-PtoolchainVersion=<N>` runs tests on another JDK.

Implications for riscv64: a riscv64 JDK 25 plus the Gradle wrapper is required to build. The pinned Liberica JDK may not be available on riscv64 via SDKMAN [NEEDS VERIFICATION, not checked]. The working invocation on a host with JDK 25, `./gradlew build -PskipDocs`, is an inference and was not run. No build or test was executed on riscv64 hardware or under QEMU, so known build failures: Data not available: no riscv64 build was attempted.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

Feature matrix: Spring core, context, web and data modules are pure Java, so no feature is architecture-gated in the Spring tree. Functional gaps from Spring code: none found. Gaps come from optional components:

| Feature | Dependency | riscv64 status |
|---|---|---|
| Spring AOT / native-image | GraalVM | Blocked: native-image has no riscv64 platform (oracle/graal #13351 open, #13516 open) |
| Native epoll transport | Netty | Pure-Java Netty runs; native classifier presence not verified |
| TLS via OpenSSL/BoringSSL | netty-tcnative | Ubuntu 26.04 packages 2.0.28; upstream riscv64 classifier not verified |

Performance gaps: Data not available: no RISC-V benchmark data was found for Spring Framework. Not verified: web benchmark sources beyond the RISE sitemap titles, which show no Spring post. Security hardening gaps and NaN/floating-point issues: none found; the issue search for "riscv64" returned only #33575, and no NaN or floating-point RISC-V issues were found.

## 7. CI/CD Infrastructure

No riscv64 CI exists. A fresh checkout at ced0465 has 14 workflow files in .github/workflows. Case-insensitive grep for `riscv|risc-v|qemu|aarch64|arm64` over .github returned 0 matches. ci.yml was read in full: trigger is a daily cron `30 9 * * *`, runner `${{ matrix.os.id }}` with a single Linux entry `${{ vars.UBUNTU_MEDIUM || 'ubuntu-latest' }}`, Java matrix 17, 21, 25 and 27 with Linux/Java 25 excluded, 60-minute timeout. Other workflows run on ubuntu-latest, UBUNTU_SMALL/UBUNTU_MEDIUM variables or `ubuntu-latest-2-8-usw1`. No .gitlab-ci.yml, Jenkinsfile, .cirrus.yml or ci/ directory was found (only the repo-wide grep confirms this) [NEEDS VERIFICATION].

| Item | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI runner | x86 ubuntu GitHub-hosted | none | none |
| Hardware | GitHub-hosted | none | none |
| RISE runners | n/a | n/a | none found |

RISE involvement: none found. riseproject.dev (home page, 2026-11-23 feed, sitemap titles) does not mention Spring, Java or the JVM. Data not available: the RISE org repo list, so this is incomplete.

## 8. Distribution and Release Status

- Upstream: platform-neutral jars on [Maven Central](https://repo.maven.apache.org/maven2/org/springframework/spring-core/maven-metadata.xml), latest 7.1.0. GitHub releases show "Assets: 2" each, filenames not seen (likely source archives) [NEEDS VERIFICATION].
- PyPI: no `spring-framework` project. RISE wheel index: no entry.
- Ubuntu 26.04 (resolute): no "Spring Framework" package found on packages.ubuntu.com [NEEDS VERIFICATION]. Not packaged as a single binary. Arch RISC-V: not confirmed either way.
- Downstream: openEuler packages Spring on riscv64 (3.2.18, [Gitee PR #51](https://gitee.com/src-openeuler/springframework/pulls/51.patch)).

To get a working setup, a user installs a riscv64 JDK 17+ (Ubuntu 26.04 riscv64 ships openjdk-11/17/21/25) and consumes the Maven Central jars unchanged. To build from source, use a riscv64 JDK 25 and the Gradle wrapper (Ubuntu's gradle is 4.4.1, too old).

## 9. Dependencies

Ubuntu data is from the Ubuntu ports riscv64 Packages index for resolute. Build/test/release columns marked "Not verified" have no data.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| OpenJDK | Runtime/JIT, critical | Yes, Ubuntu 26.04 riscv64 builds (openjdk-25-jdk-headless 25.0.3~7ea-2) | Not verified | Yes, Ubuntu 26.04 | openjdk/jdk "riscv64" issue search: 0 results; see [OpenJDK report](project-reports/openjdk.md) (yellow) |
| Kotlin | Compiler, build, optional | JVM artifacts are bytecode and run on riscv64 JDK; Kotlin/Native has no riscv64 target; Ubuntu has only kotlin 1.3.31 | Not verified | Maven artifacts platform-independent | JetBrains/kotlin "riscv64": 0 results; see [Kotlin report](project-reports/kotlin.md) (orange) |
| Gradle | Build tool, critical | Use the wrapper on a riscv64 JDK; Ubuntu gradle 4.4.1 is too old | Not verified | Not verified | Not verified |
| Netty | Networking, optional (spring-webflux/reactor-netty) | Pure-Java runs; native epoll JNI riscv64 not verified; Ubuntu libnetty-java 4.1.48 vs 4.2.21 pinned | Not verified | Unverified; a 4.1.112.Final `linux-riscv64` epoll classifier appears in #33575 | netty/netty "riscv64": 3 results (#13667 "Add support for RISC-V" closed 2023-10-25; #12737 closed 2022-08-25; #17997 open, unrelated). No project report |
| netty-tcnative | TLS JNI, optional | Ubuntu libnetty-tcnative-jni 2.0.28 | Not verified | Not verified | netty/netty-tcnative "riscv64": 0 results. No project report |
| Reactor | Reactive streams, optional | Pure Java; Ubuntu libreactor-core-java 2.0.8 vs 2026.0.0 pinned | Not verified | Maven Central pure Java | reactor/reactor-core "riscv64": 0 results |
| Byte Buddy | Bytecode generation, test, optional | Pure Java; Ubuntu libbyte-buddy-java 1.18.4 vs 1.17.6 pinned | Not verified | Maven Central pure Java | raphw/byte-buddy: 1 result (#1893, closed 2026-03-24, not riscv-specific). No project report |
| GraalVM | Native-image/AOT, optional | No: native-image has no riscv64 platform; not in Ubuntu riscv64 | Not verified | No | oracle/graal: 24 results, open #13351 (riscv64 platform support, 2026-04-17), open #13516 (LLVM backend, 2026-05-11); see [GraalVM report](project-reports/graalvm.md) (orange) |
| Protocol Buffers | Serialization, optional | Java runtime pure Java; Ubuntu libprotobuf-java 3.21.12 vs 4.36.2 pinned | Not verified | protoc riscv64 prebuilts requested (#17798 closed 2024-08-13) | protocolbuffers/protobuf: 8 results (#12266 closed 2023-03-17; #14549 closed 2023-10-27); see [Protocol Buffers report](project-reports/protocol-buffers.md) |
| Tomcat | Servlet container, test, optional | Pure Java; Ubuntu libtomcat11-java 11.0.18 vs 11.0.27 pinned | Not verified | Maven Central pure Java | apache/tomcat "riscv64": 0 results. No project report |
| Jetty | Servlet container, test, optional | Pure Java; Ubuntu libjetty12-java 12.0.32 vs 12.1.15 pinned | Not verified | Maven Central pure Java | Data not available: riscv64 issue status |

Deep dive on native or JIT-adjacent dependencies:
- OpenJDK is the real dependency. The riscv64 port has been in the OpenJDK tree since JDK 19 (JEP 422) [NEEDS VERIFICATION]. Spring needs JDK 17+ to run and JDK 25 to build.
- Netty native transports (JNI) and netty-tcnative are the only pieces that need riscv64 native builds, and both are optional.
- GraalVM native-image is the only hard blocker, and it affects only Spring AOT native images.
- Compression JNI wrappers (zstd-jni, snappy-java, lz4-java) are not Spring-pinned; Ubuntu riscv64 has libzstd-jni-java 1.5.2, libsnappy-java 1.1.10.8 and liblz4-java 1.8.0. See [zstd](project-reports/zstd.md), [snappy](project-reports/snappy.md), [LZ4](project-reports/lz4.md) reports.

Other pure-Java pins (Jackson 2.21.8, Hibernate 7.4.17, Caffeine 3.3.1, BouncyCastle, AspectJ 1.9.27, JUnit, Mockito) are packaged in Ubuntu riscv64 at older versions; riscv64 issue searches for Jackson, Hibernate, Caffeine and BouncyCastle returned 0 results, AspectJ was not searched.

## 10. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#33575](https://github.com/spring-projects/spring-framework/issues/33575) | spring-context (6.x) incompatibility with spring boot 3.3.3 | Closed as not planned, `status: invalid` | None for RISC-V | VerifyError in ConfigurationClassEnhancer from a transitive Spring Boot 2.x dependency. "riscv64" appears only in a pasted Netty classifier line. Issue body not verified verbatim [NEEDS VERIFICATION] |

Searches (repo:spring-projects/spring-framework, 2026-12-04): "riscv" 0 issues, 0 PRs; "riscv64" 1 issue (above), 0 PRs; "risc-v" 0 issues, 0 PRs; commits "riscv"/"riscv64" 0. The 0 PR results are not verified by a second route [NEEDS VERIFICATION]. Correctness bugs on riscv64: none found. Related downstream dependency issues are listed in Section 9 (oracle/graal #13351, #13516).

## 11. Objections and Upstream Blockers

- Stated objections: none. No riscv issue or PR exists to object to.
- Technical blockers: GraalVM native-image lacks riscv64 (optional AOT path only). Build needs a riscv64 JDK 25 toolchain.
- Organizational blockers: none found. Spring is Broadcom-stewarded with a core-committer model; no stance on new ports is published.
- Acceptance probability: Data not available. No riscv64 patch has been proposed and none appears to be needed.

## 12. Spring-side Verification Notes

- The repository has 14 workflow files by direct listing.
- The openEuler patch targets "Spring 3.2.18", a version number that does not match Spring Framework's 5/6/7 lines. The patch content itself is confirmed (spring.spec +7/-1, riscv64-only heap option), but which project and version it packages is [NEEDS VERIFICATION].
- Ubuntu package data comes from the live Ubuntu ports index.

## 13. Readiness Assessment

- **Color:** green ()
- **Release provider:** upstream

Justification: Step 0 applies: architecture-independent; inherits riscv64 from its runtime. Spring Framework is a platform-neutral JVM library (Java/Kotlin) with no native, JNI, assembly or arch-specific code, so it runs on any riscv64 JDK 17+ and is not penalized for having no riscv64 CI ([repo](https://github.com/spring-projects/spring-framework); shallow clone at ced0465 had 0 riscv/aarch64/os.arch/native-source matches). Artifacts are published upstream as platform-neutral jars on [Maven Central](https://repo.maven.apache.org/maven2/org/springframework/spring-core/maven-metadata.xml), latest 7.1.0. Confidence high; as_of 2026-12-04.

Pending work that could change the grade: none upstream (no riscv64 issues or PRs; #33575 is a false positive; no RISE involvement found). Caveats that do not change the grade: the build needs a riscv64 JDK 25 toolchain plus the Gradle wrapper, and optional native pieces (Netty native transports, netty-tcnative, GraalVM native-image/AOT, blocked on riscv64 per the GraalVM report) are separate projects with their own colors. The downstream openEuler Gitee PR #51 only raises -Xmx for riscv64 builds of a Spring 3.2.18 package.

## 14. Investment Analysis

RISE check first: no RISE work, funding or runner usage for Spring Framework was found (home page, 2026-11-23 feed, 40-post sitemap titles, wheel builder list); Data not available: the RISE org repo list, so coverage is incomplete. Nothing is sized as already covered.

### 14.1 Functional Enablement

No Spring code changes are needed. The work is documenting a riscv64 JDK 25 build path (JDK availability, Gradle wrapper behavior, auto-download of non-riscv64 JDKs) and validating `./gradlew build` on riscv64. Effort estimates below are engineering estimates, not derived from findings.

### 14.2 Performance Optimization

Data not available: no RISC-V performance data for Spring exists. Performance is determined by the JDK (see [OpenJDK report](project-reports/openjdk.md)). A baseline benchmark run on riscv64 hardware would be the first step.

### 14.3 CI/CD Infrastructure

Spring CI is x86-only. A nightly riscv64 job (for example on a RISE runner, which exist per RISE's 2026-03-24 and 2026-05-12 posts, not verified) [NEEDS VERIFICATION] running `./gradlew build` would provide the first signal. Upstream acceptance of such a job is unknown.

### 14.4 Ecosystem Enablement

Priority is on dependencies, not Spring: GraalVM native-image riscv64 (oracle/graal #13351, #13516), Netty native epoll and netty-tcnative riscv64 classifiers, and a riscv64-installable Gradle/JDK 25 toolchain.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Validate full `./gradlew build` and test suite on riscv64 JDK 25, document results | 2 | Downstream/RISE | Medium |
| Functional | Confirm Netty native epoll and netty-tcnative riscv64 classifiers on Maven Central | 1 | Netty project / RISE | Medium |
| Performance | Baseline Spring benchmark on riscv64 hardware vs arm64 | 3 | Downstream | Low |
| CI/CD | Nightly riscv64 build job on native runner | 2 | Spring team / RISE | Low |
| Ecosystem | GraalVM native-image riscv64 support (tracked in GraalVM report) | Not sized here | GraalVM project | Low for Spring, critical for AOT users |

## 15. References

- [Spring Framework repository](https://github.com/spring-projects/spring-framework)
- [Spring Framework homepage](https://spring.io/projects/spring-framework)
- [Spring Framework releases](https://github.com/spring-projects/spring-framework/releases)
- [Spring Framework Versions wiki](https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-Versions)
- [Issue #33575](https://github.com/spring-projects/spring-framework/issues/33575)
- [spring-core maven-metadata.xml on Maven Central](https://repo.maven.apache.org/maven2/org/springframework/spring-core/maven-metadata.xml)
- [openEuler springframework PR #51 patch](https://gitee.com/src-openeuler/springframework/pulls/51.patch)
- [RISE project](https://riseproject.dev)
- [RISE members](https://riseproject.dev/members/)
- [RISE feed](https://riseproject.dev/feed/)
- [RISE Python wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [Ubuntu ports resolute riscv64 Packages index](http://ports.ubuntu.com/ubuntu-ports/dists/resolute/main/binary-riscv64/Packages.gz)
- [OpenJDK report](project-reports/openjdk.md), [Kotlin report](project-reports/kotlin.md), [GraalVM report](project-reports/graalvm.md), [Protocol Buffers report](project-reports/protocol-buffers.md), [zstd report](project-reports/zstd.md), [snappy report](project-reports/snappy.md), [LZ4 report](project-reports/lz4.md)
