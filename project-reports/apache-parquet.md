---
title: Apache Parquet
parent: Project Reports
color: green
dependencies:
  - name: OpenJDK
    relation: runtime-dependency
    criticality: critical
  - name: Maven
    relation: build-dependency
    criticality: critical
  - name: snappy-java
    relation: runtime-dependency
    criticality: critical
  - name: zstd-jni
    relation: runtime-dependency
    criticality: critical
  - name: Apache Hadoop
    relation: runtime-dependency
    criticality: critical
  - name: Apache Thrift
    relation: runtime-dependency
    criticality: critical
  - name: Protocol Buffers
    relation: runtime-dependency
    criticality: optional
  - name: Apache Avro
    relation: runtime-dependency
    criticality: optional
  - name: guava
    relation: runtime-dependency
    criticality: optional
  - name: Brotli4j
    relation: runtime-dependency
    criticality: optional
  - name: aircompressor
    relation: runtime-dependency
    criticality: optional
  - name: XZ for Java
    relation: runtime-dependency
    criticality: optional
  - name: fastutil
    relation: runtime-dependency
    criticality: optional
  - name: JTS Topology Suite
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="apache-parquet" %}

# Apache Parquet

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** green<br/>
**Scope:** RISC-V (riscv64/linux) support status for Apache Parquet<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Scope note: this report covers [parquet-java](https://github.com/apache/parquet-java) (formerly parquet-mr), the Java implementation of the Parquet columnar file format. The C++ implementation lives in [Apache Arrow](https://github.com/apache/arrow) (cpp/) and is a separate code base. It is mentioned only where it affects riscv64 availability of "Parquet" packages.

Technical description: parquet-java is a pure-Java Maven project. The README states it "requires Java 17 or higher and uses Maven to build. It also depends on the thrift compiler (protoc is now managed by maven plugin)". A shallow clone at commit a8739241786c142444537e547e3c2717933c2e75 (2026-12-03) contains no .c, .cc, .cpp, .h, .S or .so files, no CMakeLists.txt and no arch/ directories. Native code reaches parquet-java only through dependencies (snappy-java, zstd-jni, Brotli4j).

Governance: Apache Software Foundation Top-Level Project with its own PMC, established 2015-04, chair Julien Le Dem, license Apache-2.0 (source: [ASF committees.json](https://projects.apache.org/json/foundation/committees.json) and [ASF project record](https://projects.apache.org/json/projects/parquet.json)). Discussion is on dev@parquet.apache.org with bi-weekly open video calls ([Parquet website](https://parquet.apache.org/)). The model is standard ASF PMC meritocracy; the website itself has no explicit governance text.

Contributors: the repo has 3182 commits. By git author name, julien (473) and Julien Le Dem (215) are the same person (about 688 commits), then Tianshuo Deng (298), dependabot[bot] (278), Ryan Blue (166), Fokko Driesprong (128), Gabor Szadovszky (119). Since 2025-12-01 the most active non-bot authors are Fokko Driesprong (30), Eduard Tudenhoefner (28), Aaron Niskode-Dossett (23), Russell Spitzer (14). Employers are not stated in any source read; no employer is asserted here. The commit pattern suggests a broad community rather than one company.

Corporate sponsors and RISE: Apache and Parquet are not listed among [RISE members](https://riseproject.dev/members/) (page last updated 2026-01-09). No RISC-V company is identified as a Parquet contributor.

Community culture on new ports: no issue, PR or discussion about RISC-V was found in parquet-java, so the community stance on RISC-V is unknown. The only architecture precedent is ARM64 in 2021: PR #872 excluded the brotli codec on non-x86_64 and PR #876 re-introduced Travis CI on ARM64 (this CI is no longer in the default branch). JIRA (issues.apache.org/jira/browse/PARQUET) was not queried. Data not available: JIRA search for RISC-V.

## 2. Port History and Upstreaming Timeline

There is no riscv64 port of parquet-java and none is needed for the Java code. GitHub searches on 2026-12-04: "riscv", "riscv64", "risc-v" on issues returned 0; "riscv" on pull requests returned 0; "riscv64" on pull requests returned 1 (PR 1113); "risc-v" on pull requests returned 4 (PRs 872, 2985, 3541, 3881); commit search for "riscv" returned 0. Local `git log -i --grep=risc` found nothing, but history was fetched to depth 3000 of 3182 commits, so about 180 of the oldest commits were not searched.

| Date | Event | Source |
|---|---|---|
| 2021-02-26 | PR #872 merged: brotli-codec made an amd64-only dependency. A comment of 2021-02-19 says builders on PPC64, s390x or RISC-V would face the same problem (hypothetical, no RISC-V work) | [PR #872](https://github.com/apache/parquet-java/pull/872) |
| 2023-06-16 | PR #1113 merged: snappy-java bumped to 1.1.10.1. Quoted snappy-java 1.1.10.0 notes list "Add Linux-riscv64 support" (xerial/snappy-java#396). No parquet-java change for RISC-V | [PR #1113](https://github.com/apache/parquet-java/pull/1113) |
| 2024-09-30 | PR #2985 merged: xz 1.9 to 1.10. Quoted changelog: "Add ARM64 and RISC-V BCJ filters" (a filter feature in a pure-Java library, not platform support) | [PR #2985](https://github.com/apache/parquet-java/pull/2985) |
| 2026-05-05 | PR #3541 merged: zstd-jni 1.5.7-7 to 1.5.7-8. Quoted upstream commits: "Test on RISE RISC-V runners" and its revert | [PR #3541](https://github.com/apache/parquet-java/pull/3541) |
| 2026-10-29 | PR #3881 merged: actions/setup-java 6.0.1 to 6.1.0. Quoted notes: "Support Temurin on Linux RISC-V" (actions/setup-java#1269) | [PR #3881](https://github.com/apache/parquet-java/pull/3881) |

Key contributors: none for RISC-V in parquet-java. The RISC-V work in dependencies was done upstream by others (luhenry for snappy-java#396). Is it fully upstream: not applicable, since no parquet-java-specific patches exist. All five PR matches are incidental (bot dependency bumps and one hypothetical comment). The PR details are taken from the github.com PR pages and are not otherwise sourced [NEEDS VERIFICATION]. The first release containing each PR was not verified.

## 3. Upstream Support Tier

Formal tier policy: none. The repo has no PLATFORMS.md, SUPPORT.md, MAINTAINERS, OWNERS, CODEOWNERS or docs/platforms. The contributing guide pages were not read in full. Data not available: a written platform support policy.

Evidence: all 8 workflow files in .github/workflows run on x86 GitHub-hosted runners (ubuntu-latest, or ubuntu-slim for stale-prs.yml). No QEMU, no riscv64 runner and no architecture matrix. A repo-wide case-insensitive grep for riscv, risc-v and rv64 returned 0 matches. The only published artifacts are platform-neutral jars on Maven Central ([parquet-hadoop maven-metadata.xml](https://repo1.maven.org/maven2/org/apache/parquet/parquet-hadoop/maven-metadata.xml): latest and release 1.18.2, last updated 2026-11-11).

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Upstream CI | GitHub-hosted x86 runners (8 workflow files) | None in default branch (Travis ARM64 from PR #876 no longer present) | None |
| Official binaries | Platform-neutral jars | Platform-neutral jars | Platform-neutral jars |
| Release-blocking | No tier policy | No tier policy | No tier policy |
| Optional x86 vector plugin | Yes (AVX512) | No | No |
| Native codecs via dependencies | snappy-java, zstd-jni, Brotli4j | same | same (see Section 9) |

## 4. Technical Architecture and RISC-V-Specific Subsystems

parquet-java has no JIT backend, no assembly, no crypto intrinsics and no GC barriers of its own. Greps for riscv, rvv, vfloat32m1 and rv64 returned 0 hits, both in the local clone and via GitHub code search (sanity checks: "ByteBuffer" returned 274 hits, so the index works). Architecture strings (aarch64, arm64, amd64, x86_64) appear only in the Maven wrapper scripts (mvnw lines 124-130, mvnw.cmd line 62), which select a Maven distribution for the build host.

The only architecture-specific code is the optional x86 plugin parquet-plugins/parquet-encoding-vector:
- ByteBitPacking512VectorLE.java (3233 lines): bit-unpacking with the JDK incubator Vector API (jdk.incubator.vector) using 512-bit species (ByteVector, ShortVector, IntVector SPECIES_512). Javadoc: "AVX512 on Little Endian architectures".
- ParquetReadRouter.java (143 lines): dispatches with a switch on VectorSupport (VECTOR_512) chosen by getSupportVectorFromCPUFlags(). Comments say the 512-bit path needs the Intel avx512vbmi and avx512_vbmi2 flags. Only the comments and the dispatch switch were checked, not how flags are read.
- VectorSupport.java (27 lines): the dispatch enum.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Core encodings, bit-packing, readers/writers | Portable Java | Portable Java | Portable Java (runs on any JVM) |
| Vector plugin (optional) | AVX512 Vector API, complete | Absent | Absent; hardcoded 512-bit path, no RVV variant. Scalar Java bit-packing is used |
| Native codecs | via dependencies | via dependencies | via dependencies |

How the plugin behaves on riscv64 beyond "no RISC-V case exists" was not verified [NEEDS VERIFICATION]. The plugin is an opt-in Maven profile (vector-plugins), not part of the core.

## 5. Build System, Cross-Compilation, and Toolchain

Build system: Maven via the wrapper. No CMake, configure script or cross-compilation setup exists.
- Build: `LC_ALL=C ./mvnw clean install`
- CI build: `./mvnw install --batch-mode -DskipTests=true -Dmaven.javadoc.skip=true -Dsource.skip=true -Djava.version=17`, then `./mvnw verify --batch-mode javadoc:javadoc` with TEST_CODECS='uncompressed,brotli,gzip,snappy,zstd'.
- Vector plugin: `./mvnw clean package -P vector-plugins` (README: Java 17+, 64-bit).

Toolchain: JDK 17 or higher (maven.compiler.release=17, enforcer requires [17,)). The Thrift compiler 0.25.0 must be installed; the README builds it from source (`./configure --disable-libs`, `make install`). The [dev/docker/Dockerfile](https://github.com/apache/parquet-java/blob/master/dev/docker/Dockerfile) builds it with g++, make, autoconf, automake, bison, flex, libboost-dev, libevent-dev, libssl-dev, libtool and pkg-config, with no version pins. Protoc is managed by protoc-jar-maven-plugin 3.11.4, which may bundle native protoc binaries; its riscv64 status was not verified [NEEDS VERIFICATION].

QEMU: not used anywhere in the repo. Known build failures on riscv64: none found. A riscv64 build of the Thrift compiler and the Docker base image (maven:3.9.8-eclipse-temurin-17) was not tested or verified for riscv64; the Dockerfile is not riscv64-specific.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Core read/write, all encodings | Yes | Yes (JVM) | Yes (JVM) |
| Snappy codec | Native via snappy-java | Native | Native: libsnappyjava.so for Linux/riscv64 is in the snappy-java 1.1.10.12 jar |
| ZSTD codec | zstd-jni | zstd-jni | zstd-jni linux_riscv64 classifier jar on Maven Central |
| Brotli codec | Yes | Yes | Brotli4j native-linux-riscv64 exists on Maven Central; see discrepancy below |
| AVX512 vector decoding plugin | Yes | No | No |

Discrepancy on Brotli: PR #872 (2021) made the old brotli-codec dependency amd64-only because its binaries exist only for x86_64. The current pom uses Brotli4j 1.24.0, and Maven Central lists native-linux-riscv64 for Brotli4j up to 1.24.0. These findings come from different dependencies and eras; whether the current build still excludes brotli on non-amd64 was not checked [NEEDS VERIFICATION].

Functional gaps: none identified for the core. Performance gaps: the optional AVX512 plugin has no RVV equivalent, so riscv64 uses scalar Java bit-packing. No benchmark data was found; data not available: riscv64 Parquet benchmark search, so this is not proof that none exists [NEEDS VERIFICATION]. Security hardening gaps and NaN/floating-point semantics issues: none found. Searches for "riscv nan floating" returned 0.

## 7. CI/CD Infrastructure

There is no riscv64 CI. Files in .github/workflows (8 files):
- ci-hadoop3.yml: push, pull_request; ubuntu-latest; matrix is the Java version only.
- ci-release-scripts.yml: pull_request, push; ubuntu-latest.
- release-cancel-rc.yml, release-prepare-rc.yml, release-publish.yml: workflow_dispatch; ubuntu-latest.
- stale-prs.yml: schedule, workflow_dispatch; ubuntu-slim.
- vector-plugins.yml: push, pull_request; ubuntu-latest; matrix of Java version and codecs.
- zizmor.yml: push, pull_request; ubuntu-latest.

The files were grepped for runner, trigger, qemu and arch lines, not read in full. No .gitlab-ci.yml, Jenkinsfile, .cirrus.yml, .travis.yml, appveyor or CircleCI file exists. No RISE runner is used.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI | ubuntu-latest, JDK 17 Temurin | None | None |
| RISE runners | n/a | n/a | Not used |
| Hardware | GitHub-hosted x86 | n/a | n/a |

Relevant context: the [RISE RISC-V runners](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/) exist for GitHub, and the actions/setup-java v6.1.0 release adds "Support Temurin on Linux RISC-V" (via [PR #3881](https://github.com/apache/parquet-java/pull/3881)). Whether a riscv64 Temurin JDK setup would work in parquet-java workflows was not tested. zstd-jni experimented with RISE runners in 1.5.7-8 and reverted it (quoted in [PR #3541](https://github.com/apache/parquet-java/pull/3541); reason not given).

## 8. Distribution and Release Status

- Maven Central: platform-neutral jars. The 1.18.2 directory lists only jars, javadoc, sources, tests, cyclonedx and signature files. No riscv64 artifact exists and none is needed.
- GitHub releases: the releases page shows 1.18.2 (Latest, 11 Nov), and 1.19.0 RC9 and RC8 (pre-releases), each with "2 assets" whose filenames were not captured. Asset names are unverified [NEEDS VERIFICATION]; two assets is consistent with the auto-generated source archives.
- PyPI: no project named apache-parquet exists on PyPI. The unrelated third-party "parquet" 1.3.1 has only a py3-none-any wheel and an sdist. pyarrow 26.0.1 (the Python bindings, from Arrow C++) lists no riscv64 file.
- RISE wheel builder: no apache-parquet package in the GitLab PyPI index. pyarrow and parquet are not listed on the [wheel builder page](https://riseproject.gitlab.io/python/wheel_builder/) [NEEDS VERIFICATION].
- Ubuntu 26.04 (resolute): no parquet-java package. The Arrow C++ packages libparquet-dev, libparquet2300 and parquet-tools (23.0.1-9, universe) are absent from the riscv64 universe index; only apache-parquet-testing (test data) is present. The reason was not investigated.
- Alpine Linux v3.21 community ships a riscv64 [libparquet](https://pkgs.alpinelinux.org/package/v3.21/community/riscv64/libparquet) (C++, from apache-arrow). Arch Linux RISC-V: no listing seen, inconclusive.

What a user must do: install a riscv64 JDK 17+, then use the jars from Maven Central. Native codecs load from the dependency jars.
## 9. Dependencies

Versions are from the pom files at commit a873924. Data not available: dependency-graph status for every row; checks used Maven Central listings and GitHub issue and PR searches.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| OpenJDK | runtime-dependency, critical | JDK 17+ required; riscv64 JDK availability not verified against the project [NEEDS VERIFICATION] | Not verified | Not verified | actions/setup-java 6.1.0 adds Temurin on Linux RISC-V |
| Maven | build-dependency, critical | Pure Java; the wrapper selects a distribution only for windows-amd64, darwin-amd64, darwin-aarch64, linux-amd64 | Not verified | Not verified | Not searched |
| snappy-java | runtime-dependency, critical | Prebuilt libsnappyjava.so for Linux/riscv64 (193120 bytes) in 1.1.10.12 jar | Not verified; xerial/snappy-java#396 "Add Linux-riscv64 support" closed 2023-02-14, #283 closed 2021-05-21 | Shipped on Maven Central | No blockers. Ubuntu libsnappy-java 1.1.10.8-1 exists, riscv64 binary unconfirmed |
| zstd-jni | runtime-dependency, critical | zstd-jni-1.5.7-28-linux_riscv64.jar (547302 bytes) on Maven Central | Not verified; issue #284 and PRs #282, #285, #286 (QEMU riscv64 CI, closed Oct 2023) | Shipped (classifier jar, 2026-11-14) | No blockers. Not packaged in Ubuntu |
| Apache Hadoop | runtime-dependency, critical | JVM code runs on riscv64; native CRC acceleration for RISC-V not merged | Not verified | Not verified | Open PR #8371 (HADOOP-19849, rv64 Zbc CLMUL CRC32C, 2026-03-23); closed unmerged #7903, #7912, #8031; open PR #9050 mentions riscv64; see [Apache Hadoop report](apache-hadoop.md) |
| Apache Thrift | runtime-dependency, critical | Pure Java library 0.25.0; the compiler is built from source | Not verified | Not verified | 0 riscv64 issues or PRs in apache/thrift. Ubuntu libthrift-java is 0.19.0-1, older than required |
| Protocol Buffers | runtime-dependency, optional | Pure Java (protobuf-java); protoc via protoc-jar-maven-plugin may bundle native binaries | Not verified | Not verified | Not searched |
| Apache Avro | runtime-dependency, optional | Pure Java 1.12.2 | Not verified | Not verified | Not searched |
| guava | runtime-dependency, optional | Pure Java 33.8.0-jre | Not verified | Not verified | Not searched |
| Brotli4j | runtime-dependency, optional | Maven Central has native-linux-riscv64 up to 1.24.0 (same as pom) | Not verified; PRs #110, #111, #112 added riscv64 (closed Oct 2023) | Shipped | No blockers; open issue #234 is unrelated |
| aircompressor | runtime-dependency, optional | Pure Java 2.0.3 (not independently verified) | Not verified | n/a | 0 riscv64 issues |
| XZ for Java | runtime-dependency, optional | Pure Java (tukaani 1.12) | Not verified | n/a | 1.10 adds RISC-V BCJ filters (feature, not platform support) |
| fastutil | runtime-dependency, optional | Pure Java 8.5.19 | Not verified | Not verified | Not searched |
| JTS Topology Suite | runtime-dependency, optional | Pure Java jts-core 1.20.0 | Not verified | Not verified | Not searched |

Other dependencies seen: jackson 2.23.0 (pure Java) and net.openhft zero-allocation-hashing 0.27ea1 (test scope, uses Unsafe). Ubuntu resolute packages exist for libfastutil-java, libjackson2-databind-java, libxz-java, libguava-java, libjts-java, libprotobuf-java and libavro-java; riscv64 binaries were not confirmed.

Deep dive: the only dependencies with native code are snappy-java, zstd-jni and Brotli4j, and all three ship riscv64 natives in their Maven Central artifacts. The native libraries are bundled prebuilt, so parquet-java users do not compile them. Hadoop is the one dependency with open riscv64 work (CRC32C acceleration), which affects performance of checksumming, not correctness. Level 2 recursion beyond these was not done.

## 11. Known Bugs and Active Issues

No open riscv64 issues or PRs exist in parquet-java (searches in Section 2). No benchmark data and no open RISC-V correctness or performance bugs were found; this is "nothing found", not proof of absence. Not verified: general web search for such bugs.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| apache/hadoop PR #8371 | HADOOP-19849 RISC-V rv64 Zbc (CLMUL) bulk CRC32C acceleration | Open | Low (performance) | Dependency, not parquet-java |
| apache/arrow #50862 | [C++][Gandiva] On riscv64, Gandiva fails at runtime | Closed (2026-08-14) | n/a | Gandiva is not Parquet; issue body not verified [NEEDS VERIFICATION] |
| apache/arrow PR #49556 | Add riscv64 manylinux wheel builds | Draft, unmerged | n/a | Parquet C++ only, see Section 13 |

Correctness bugs: none found.

## 12. Objections and Upstream Blockers

Stated objections: none. No RISC-V proposal has been made to the project. Technical blockers: none identified for the Java code. Organizational blockers: none identified, but Apache and Parquet are not RISE members and the community stance is unknown. Acceptance probability: not assessable from data; the project accepted the ARM64 precedent (PR #872, PR #876) when a contributor proposed it. The one concrete gap, a riscv64 CI job, would be an unrequested change; no maintainer response exists.

## 13. Readiness Assessment

- **Color:** green
- **Release provider:** upstream

Justification: parquet-java is a pure-Java Maven project with no .c/.cpp/.S files and no native code, and it publishes only platform-neutral jars to Maven Central ([parquet-hadoop 1.18.2](https://repo1.maven.org/maven2/org/apache/parquet/parquet-hadoop/maven-metadata.xml)), so it inherits riscv64 from the JVM. It is not penalized for lacking riscv64 CI (none in the 8 workflow files; repo-wide grep for riscv, risc-v, rv64 returned 0 matches). Optional native codecs come from dependencies that already ship riscv64: snappy-java since 1.1.10.0 (bumped in [PR #1113](https://github.com/apache/parquet-java/pull/1113)), a zstd-jni linux_riscv64 classifier jar, and Brotli4j native-linux-riscv64; the old brotli-codec was excluded on non-x86_64 in [PR #872](https://github.com/apache/parquet-java/pull/872). The only arch-specific code is the optional x86 AVX512 Vector API plugin, which is not core. Not verified on riscv64 hardware; confidence high.

Pending work: no Parquet-specific RISE work. Indirect only: Apache Arrow draft [PR #49556](https://github.com/apache/arrow/pull/49556) (riscv64 manylinux wheels on RISE runners, covers Parquet C++ not parquet-java, unmerged as of 2026-11-10). Hadoop PR #8371 is open; Ubuntu resolute riscv64 lacks the Arrow-based libparquet packages (unrelated to parquet-java). Unverified: GitHub release asset filenames.

## 14. Investment Analysis

Before sizing: RISE has done or funded no Parquet-specific work. The RISE blog (40 posts, 2024-05-15 to 2026-11-23) has no Parquet title, though post bodies were not read. Arrow PR #49556 (author gounthar, opened 2026-03-19, draft) adds a manylinux_2_39 riscv64 wheel using the `ubuntu-24.04-riscv` runner label. On 2026-04-10 Ludovic Henry (RISE TSC Co-Chair) said it could not merge until a faster runner pool (2-3x) arrived around May-June 2026; whether that happened is unknown. A fork CI job built in about 4 hours and all 59 test binaries crashed within about 2 seconds each (suspected SIGILL, cause unconfirmed). Arrow wheels are out of scope for parquet-java and are not sized here.

### 14.1 Functional Enablement

None required for parquet-java core. Optional: verify end-to-end on riscv64 hardware with snappy, zstd and brotli codecs enabled (TEST_CODECS), since no test result was found.

### 14.2 Performance Optimization

The optional vector plugin is hardcoded to 512-bit x86 AVX512. An RVV-width-agnostic variant of the Vector API path would depend on JDK riscv64 Vector API support, which was not researched [NEEDS VERIFICATION]. No benchmark data exists to justify the work.

### 14.3 CI/CD Infrastructure

Add a riscv64 job using the RISE runners to a build/test workflow, subject to Apache INFRA approval of the GitHub App (concerns about this were raised by Arrow reviewers in PR #49556). Needs a riscv64 JDK 17 and a Thrift 0.25.0 compiler build.

### 14.4 Ecosystem Enablement

Track Arrow PR #49556 and Hadoop PR #8371. Downstream engines (Spark, Flink, etc.) consume parquet-java; their reports are separate.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Run parquet-java test suite with all codecs on riscv64 hardware | 1 | Chip company / RISE | High |
| CI/CD | Add riscv64 job on RISE runners to upstream CI | 2 | RISE + parquet-java maintainers | Medium |
| Performance | RVV-aware Vector API bit-packing path (optional plugin) | Not sized (no data) | Chip company | Low |
| Ecosystem | Track Arrow PR #49556 and Hadoop PR #8371 | 0.5 | RISE | Low |

Effort figures are estimates.

## 15. References

- [apache/parquet-java repository](https://github.com/apache/parquet-java)
- [Apache Parquet website](https://parquet.apache.org/)
- [PR #872 PARQUET-1975 Disable BrotliCodec for non-x86_64](https://github.com/apache/parquet-java/pull/872)
- [PR #1113 PARQUET-2312 Bump snappy-java](https://github.com/apache/parquet-java/pull/1113)
- [PR #2985 Bump org.tukaani:xz](https://github.com/apache/parquet-java/pull/2985)
- [PR #3541 Bump zstd-jni](https://github.com/apache/parquet-java/pull/3541)
- [PR #3881 Bump actions/setup-java](https://github.com/apache/parquet-java/pull/3881)
- [Maven Central parquet-hadoop metadata](https://repo1.maven.org/maven2/org/apache/parquet/parquet-hadoop/maven-metadata.xml)
- [ASF committees.json](https://projects.apache.org/json/foundation/committees.json)
- [ASF project record for Parquet](https://projects.apache.org/json/projects/parquet.json)
- [RISE members](https://riseproject.dev/members/)
- [RISE RISC-V Runners announcement](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/)
- [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [Apache Arrow PR #49556](https://github.com/apache/arrow/pull/49556)
- [Apache Arrow issue #50862](https://github.com/apache/arrow/issues/50862)
- [Alpine Linux libparquet riscv64](https://pkgs.alpinelinux.org/package/v3.21/community/riscv64/libparquet)
- [LF RISE LR_00_009 Port arrow-c-data](https://lf-rise.atlassian.net/wiki/spaces/HOME/pages/8590834/LR_00_009+Port+org.apache.arrow+arrow-c-data)
- [Parquet implementation status](https://parquet.apache.org/docs/file-format/implementationstatus)
- [Ubuntu resolute package list](https://packages.ubuntu.com/resolute/allpackages?format=txt.gz)
- [Ubuntu ports resolute riscv64 universe index](http://ports.ubuntu.com/ubuntu-ports/dists/resolute/universe/binary-riscv64/Packages.gz)
