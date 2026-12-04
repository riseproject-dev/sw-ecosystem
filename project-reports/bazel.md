---
title: Bazel
parent: Project Reports
color: orange
dependencies:
  - name: OpenJDK
    relation: runtime-dependency
    criticality: critical
  - name: Abseil
    relation: runtime-dependency
    criticality: critical
  - name: rules_python
    relation: build-dependency
    criticality: critical
  - name: gRPC
    relation: runtime-dependency
    criticality: critical
  - name: zlib
    relation: runtime-dependency
    criticality: critical
  - name: zstd
    relation: runtime-dependency
    criticality: optional
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: Python
    relation: build-dependency
    criticality: critical
  - name: rules_java
    relation: build-dependency
    criticality: critical
---

{% include dependency-graph.html slug="dependencies" subset="bazel" %}

# Bazel

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for Bazel<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

[Bazel](https://github.com/bazelbuild/bazel) ([homepage](https://bazel.build/)) is a build and test system. It is mainly Java and Starlark, with some C++ and Rust, plus JNI. Its manifest is MODULE.bazel (bzlmod); master is version 10.0.0-prerelease. The latest stable release is 9.3.3 (2026-11-19); 10.0.0rc4 and 8.9.0 were released the same day.

Governance is vendor-led, with no foundation. docs/contribute/policy.mdx states: "The Bazel project is led and managed by Google and has a large community of contributors outside of Google." Owners are the Google Bazel team; Maintainers are the Google team plus designated GitHub users. A Google CLA is required. The license is Apache 2.0.

Corporate contributors over 2025-12-01 to 2026-12-04 (git history): Google dominates (~2,725 commits from @google.com addresses); BuildBuddy (Fabian Meumertzheim, 429 commits); EngFlow (~51); Aspect (4). None of these is a RISC-V vendor.

Community stance on new ports: no explicit statement. The policy says Maintainers "should make every effort to accept worthwhile contributions", and the external riscv64 bootstrap patch from kxxt was accepted. A maintainer also said in 2024 that RISC-V "isn't one of our prioritizes so far, but PRs are welcome!" ([#23051](https://github.com/bazelbuild/bazel/issues/23051)).

Google is a RISE Premier member ([members page](https://riseproject.dev/members/)). No RISE blog post, runner use or funded work mentions Bazel (see Section 14).

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2020-12-10 | Issue "Supporting 64bit RISC-V" opened | [#12683](https://github.com/bazelbuild/bazel/issues/12683) |
| 2021-02-15 | First successful experimental Debian RISC-V build (olekw, Debian) | [#12683](https://github.com/bazelbuild/bazel/issues/12683) |
| 2021-02-24 | bazel-bootstrap with riscv support uploaded to Debian unstable | [#12683](https://github.com/bazelbuild/bazel/issues/12683) |
| 2021-03-01 | Commit "Support mips64 and riscv64" (Yun Peng, Google) upstreams the Debian patches; #12683 closed | [1c29dff](https://github.com/bazelbuild/bazel/commit/1c29dff364fd34d7e6158c812cfd6d96f66be747), [PR #13057](https://github.com/bazelbuild/bazel/pull/13057) |
| 2024-07-16 to 07-22 | Bazel 7.1.0 and 6.1.0 fail on riscv64 (rules_python error, SIGILL); maintainer says RISC-V is not officially supported | [#23018](https://github.com/bazelbuild/bazel/issues/23018), [#23051](https://github.com/bazelbuild/bazel/issues/23051), [#12683](https://github.com/bazelbuild/bazel/issues/12683) |
| 2025-02-10 | Commit "Add support for riscv64 linux" (kxxt, external) fixes bootstrapping by changing `uname -p` to `uname -m` in src/minimize_jdk.sh | [5f74b9a](https://github.com/bazelbuild/bazel/commit/5f74b9a84f6270ae8ce9c5c6280d4c0e5428352f), [PR #25236](https://github.com/bazelbuild/bazel/pull/25236) |
| 2025-03-26 | kxxt opens 7.x backport PR | [#25699](https://github.com/bazelbuild/bazel/pull/25699) |
| 2025-04-01 | 8.2.0 cherry-pick merged | [#25745](https://github.com/bazelbuild/bazel/pull/25745) |
| 2025-04-12 | kxxt reports 8.2.0rc3 builds on riscv64 | [#23018](https://github.com/bazelbuild/bazel/issues/23018) [NEEDS VERIFICATION] |
| 2025-11-17 | #25699 closed unmerged ("didn't make it for 7.7.0") | [#25699](https://github.com/bazelbuild/bazel/pull/25699) |
| 2026-03-21 | Request for riscv release packages opened; triaged P4 on 2026-03-25 | [#29043](https://github.com/bazelbuild/bazel/issues/29043) |
| 2026-07-20 and 2026-11-18 | Embedded JDK updated to 26, then 27.0.1.1, including riscv64 entries | [1bdb57c](https://github.com/bazelbuild/bazel/commit/1bdb57c592855eb6b7948ac080ef5090cea48bf7), [30789d1](https://github.com/bazelbuild/bazel/commit/30789d19b83025d021dabece6d17565d9baec582) |

Key contributors: kxxt (external community contributor) for the 2025 bootstrap fix; Yun Peng / meteorcloudy (Google) for the 2021 upstreaming and as triager; olekw (Debian) for the original Debian patches; Fabian Meumertzheim (BuildBuddy) and wyv (Google) for JDK bumps.

Is it fully upstream? Partly. CPU detection, platform constraints and an embedded riscv64 JDK are on master, and the bootstrap fix is in 8.2.0 and later. The 6.x and 7.x branches did not receive the fix.

Discrepancy: GitHub shows #25236 and #13057 as closed, not merged, because they landed through Copybara; the commits are on master. `src/minimize_jdk.sh` on master contains only `uname -s` (line 62) and no `uname -p` anywhere in the tree, so the exact fix location on master is not confirmed. The file may have been moved or changed since the commit [NEEDS VERIFICATION]. Another discrepancy: sources differ on whether PR #25699 bumps rules_jvm_external to 6.1 or 6.2 [NEEDS VERIFICATION].

## 3. Upstream Support Tier

No formal platform tier policy exists: there is no PLATFORMS.md or SUPPORT.md, and docs/install lists Bazelisk, Ubuntu, macOS, Windows, SUSE, Docker and compile from source. [bazel.build](https://bazel.build/) says Bazel runs on Windows, macOS and Linux. A maintainer stated in July 2024 that RISC-V is not officially supported ([#12683](https://github.com/bazelbuild/bazel/issues/12683)).

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Bazel CI (.bazelci) | ubuntu2204, ubuntu2404, rockylinux8 and others | rockylinux8_arm64, macos_arm64, windows_arm64 | None (no riscv entry in .bazelci) |
| GitHub Actions | ubuntu-latest (housekeeping only) | none | none |
| Official release binary (9.3.3) | linux-x86_64 plus installers and .deb | linux-arm64 | None ([9.3.3 assets](https://github.com/bazelbuild/bazel/releases/expanded_assets/9.3.3)) |
| Embedded JDK in source tree | yes | yes | yes (Temurin 27+35) |

The asset lists for 10.0.0rc4, 9.3.3rc1, 8.9.0 and 8.9.0rc4 were not checked; each shows 74 assets, the same count as 9.3.3 [NEEDS VERIFICATION].

## 4. Technical Architecture and RISC-V-Specific Subsystems

Bazel core is Java, Starlark and JNI, and is architecture-neutral. There is no assembly, no RVV, no `__riscv` and no intrinsics code anywhere in the tree (searches for riscv, rvv, vfloat32m1_t and `__riscv`; the "rvv" hits were a false positive inside a Google Docs URL). The same holds for every other CPU: Bazel has no hand-tuned native code.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CPU enum and auto-cpu (CPU.java:31, AutoCpuConverter.java:58) | yes | yes | yes, complete |
| `linux_riscv64` config_setting (src/conditions/BUILD:79) | yes | yes | yes, complete |
| Embedded JDK and jmods selects (src/BUILD:162-163, 234; repositories.bzl:152-158, 207-210; MODULE.bazel:504-516) | yes | yes | yes, Temurin 27+35, same structure as other CPUs |
| Linux sandbox seccomp filter (src/main/tools/seccomp_exec.cc) | yes | yes | missing: guarded on x86_64 and aarch64 only |
| Hand-tuned SIMD/assembly | none | none | none |

The seccomp gap affects `--forbid_server_subprocesses`; its integration test skips on other `uname -m` values [NEEDS VERIFICATION: single source, linux-sandbox.cc not read in detail]. No ISA extensions beyond baseline are used.

## 5. Build System, Cross-Compilation, and Toolchain

Bazel does not use CMake. There is no riscv64 build doc, Dockerfile, cross toolchain file or QEMU recipe in the repository. The generic instructions are in docs/install/compile-source.mdx:

- Download the architecture-independent `bazel-<version>-dist.zip` from GitHub releases (a git clone cannot bootstrap).
- Run `env EXTRA_BAZEL_ARGS="--tool_java_runtime_version=local_jdk" bash ./compile.sh`; the output is `output/bazel`.
- Prerequisites on Ubuntu: `sudo apt-get install build-essential openjdk-25-jdk python3 rustc zip unzip`. JDK 25 is required (compile.sh checks javac is not lower than java), and rustc 1.85+ (Edition 2024) is required for bootstrapping.
- With an existing Bazel: `bazel build //src:bazel --compilation_mode=opt`.
- .bazelrc sets java_language_version=25 and java_runtime_version=remotejdk_27.

Evidence suggests a native riscv64 build should work from the dist archive plus a local JDK 25 and rustc, but this was not run. No exact GCC or Clang minimum is documented.

Known build failures:
- Bazel 7.1.0: "No platform declared for host OS linux on arch riscv64" from rules_python; needs rules_python 0.33+ ([rules_python PR #1907](https://github.com/bazel-contrib/rules_python/pull/1907)) and the rules_java fix ([#23018](https://github.com/bazelbuild/bazel/issues/23018)).
- Bazel 6.x on JDK 21: StringUnsafe NoClassDefFoundError ([#23018](https://github.com/bazelbuild/bazel/issues/23018)).
- Pre-8.2.0: `uname -p` returns "unknown" on riscv64, breaking bootstrap ([PR #25236](https://github.com/bazelbuild/bazel/pull/25236)).
- 6.x and 7.x binaries: SIGILL from abseil `rdcycle` (see Section 11).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Build and run Bazel from source | yes | yes | yes on 8.2.0+ (reported working, not verified) [NEEDS VERIFICATION] |
| Official binary | yes | yes | no |
| Linux sandbox seccomp (`--forbid_server_subprocesses`) | yes | yes | missing |
| Embedded JDK | yes | yes | yes |

Functional gaps: no official binary, no CI, no seccomp filter, no 6.x/7.x fix. Performance gaps: Data not available: no riscv64 benchmark is known; Bazel has no SIMD code to lack. Not verified: public benchmark reports for Bazel on riscv64 [NEEDS VERIFICATION]. No matching issues were found in bazelbuild/bazel for "riscv nan floating", so no NaN or floating-point issue is known. Security hardening gaps: the seccomp filter above; no other data.

## 7. CI/CD Infrastructure

No riscv64 CI exists. On master (2026-12-04), all 10 files in [.github/workflows](https://github.com/bazelbuild/bazel/tree/master/.github/workflows) (cherry-picker, community-review-labeler, labeler, notify-revert, release-helper, remove-labels, scorecard, ssl-monitor, stale, trigger-docs-update) are housekeeping jobs on `ubuntu-latest`; none builds or tests Bazel, and none uses QEMU. The [.bazelci](https://github.com/bazelbuild/bazel/tree/master/.bazelci) files (presubmit, postsubmit, build_bazel_binaries) have no riscv64 platform. No riscv or risc-v reference exists in .github or .bazelci. The Buildkite server-side pipeline configuration is not in the repository; Not verified: its contents.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Presubmit | ubuntu2204, ubuntu2404, rbe_ubuntu2404 | rockylinux8_arm64, macos_arm64 | none |
| Release binary build | rockylinux8, ubuntu2204, ubuntu2404 | rockylinux8_arm64 | none |
| RISE runners | n/a | n/a | not used |

No hardware or RISE runner is used for Bazel. Downstream builds (Debian, Arch Linux RISC-V, openEuler, riseproject-dev/python-wheels) were not verified as upstream CI.

## 8. Distribution and Release Status

- Upstream GitHub releases: no riscv64 asset in 9.3.3 ([asset list](https://github.com/bazelbuild/bazel/releases/expanded_assets/9.3.3)). Request [#29043](https://github.com/bazelbuild/bazel/issues/29043) is open at P4 ("out of scope / no bandwidth to review a PR"); the author noted a bootstrap chicken-and-egg problem.
- PyPI: no project named "bazel" exists. RISE wheel builder: no bazel wheel is published.
- Ubuntu 26.04 (resolute): bazel-bootstrap 4.2.3+ds-13 (universe) is Published on riscv64 per the Launchpad API. No package named bazel, bazel-bin, python3-bazel or libbazel exists.
- Debian: sid and forky have bazel-bootstrap 7.7.1+ds-8; trixie 4.2.3+ds-11; bookworm 4.2.3+ds-9. The packages.debian.org snippet lists riscv64 for 7.7.1+ds-8 but per-version build status is not confirmed [NEEDS VERIFICATION].
- Arch Linux RISC-V: carries the 7.x patch downstream (commit a30464b referenced in [PR #25699](https://github.com/bazelbuild/bazel/pull/25699)); Not verified: the package listing [NEEDS VERIFICATION].
- openEuler carries riscv64 patches including an abseil rdcycle fix (2024) [NEEDS VERIFICATION].

To get a working binary, a user must build from the dist archive (8.2.0 or later) with a local JDK 25 and rustc, or install the distro bazel-bootstrap package, which is 4.2.3 on Ubuntu against upstream 9.3.3.

## 9. Dependencies

Source: MODULE.bazel on master (10.0.0-prerelease). Package presence comes from Launchpad and packages.ubuntu.com. Data not available: test and release status for most entries.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| OpenJDK | runtime-dependency, critical: JVM and embedded JDK | Ubuntu has openjdk-25-jdk-headless 25.0.5.0.3+1-1~26.04.1 on riscv64; Temurin 27+35 riscv64 is embedded by Bazel | Data not available | Temurin riscv64 tarballs downloaded by repositories.bzl | See [OpenJDK report](openjdk.md) (yellow); [#23057](https://github.com/bazelbuild/bazel/issues/23057) toolchain issue closed 2026-08-03 |
| Abseil | runtime-dependency, critical: C++ core library (abseil-cpp 20250814.1) | Builds; Ubuntu libabsl-dev 20260107.0-4 | absl_hashtablez_sampler_test and absl_cordz_sample_token_test fail on riscv64 ([abseil#2002](https://github.com/abseil/abseil-cpp/issues/2002), open) | Ubuntu package present | See [Abseil report](abseil-cpp.md) (yellow). rdcycle SIGILL: [bazel#29290](https://github.com/bazelbuild/bazel/issues/29290), [#23051](https://github.com/bazelbuild/bazel/issues/23051); [abseil#1702](https://github.com/abseil/abseil-cpp/issues/1702) link failure open |
| rules_python | build-dependency, critical (2.2.0) | Needed 0.33+ for riscv64 host detection ([PR #1907](https://github.com/bazel-contrib/rules_python/pull/1907)) | Data not available: rules_python riscv64 test status | Data not available | Fix is in 0.33 and later; current pin 2.2.0 is newer |
| gRPC | runtime-dependency, critical (grpc unpinned, grpc-java 1.84.0) | Builds; Ubuntu libgrpc++-dev 1.51.1-8ubuntu1 (old) | Data not available | No official riscv64 wheels ([#41591](https://github.com/grpc/grpc/issues/41591) closed 2026-10-06) | See [gRPC report](grpc.md) (orange). Closed: SIGILL #37791, #35839 needs libatomic. grpc-java: no native riscv64 issue found |
| zlib | runtime-dependency, critical (1.3.1.bcr.8) | Ubuntu zlib1g-dev 1:1.3.dfsg+really1.3.1-1ubuntu3.2 | Data not available | Ubuntu package present | See [zlib report](zlib.md) (blue); 0 riscv64 issues in madler/zlib |
| zstd | runtime-dependency, optional (zstd-jni 1.5.6-9.bcr.2) | Ubuntu libzstd-dev 1.5.7+dfsg-3 on riscv64; libzstd-jni-java 1.5.2-5+ds-8 showed no riscv64 in its page | Data not available | Upstream Maven jar riscv64 native not confirmed | See [zstd report](zstd.md) (blue); [luben/zstd-jni#284](https://github.com/luben/zstd-jni/issues/284) riscv64 CI request closed 2023-10-31 |
| GCC | build-dependency, critical | Data not available: GCC on riscv64 status; docs list only "C++ build toolchain" | Data not available | Data not available | Data not available |
| Python | build-dependency, critical | Data not available: Python interpreter riscv64 status | Data not available | Data not available | Data not available |
| rules_java | build-dependency, critical (9.9.0) | Riscv64 JDK 21 toolchain and jni_md.h fix came via rules_java #198 and #282 | Data not available | Data not available | Fix required for 7.x bootstrap ([#23018](https://github.com/bazelbuild/bazel/issues/23018)) |

Additional dependencies found:

| Name | Role | riscv64 status |
|---|---|---|
| BLAKE3 (1.8.2.bcr.1) | SIMD hashing | Ubuntu libblake3-dev 1.8.2-1; portable fallback only, no RVV ([BLAKE3#484](https://github.com/BLAKE3-team/BLAKE3/issues/484), open) |
| Protocol Buffers | serialization | Ubuntu libprotobuf-dev 3.21.12-15ubuntu1.1 on riscv64; protoc prebuilts [#12266](https://github.com/protocolbuffers/protobuf/issues/12266) closed 2026-05-18; no open riscv64 issues found |
| re2 | regex | Ubuntu libre2-dev 20250805-1build3; 0 riscv64 issues; see [re2 report](re2.md) (yellow) |
| oneTBB | parallelism, indirect | Ubuntu libtbb-dev 2022.3.0-2; see [onetbb report](onetbb.md) (orange) |
| googletest | tests | Ubuntu 1.17.0-1build1; GetThreadCount() broken on riscv (issue #3756) per existing report; see [googletest report](googletest.md) (yellow) |
| LLVM (hermetic toolchains 0.8.27) | toolchain | Ubuntu llvm 1:21.1.6-71; hermetic prebuilts for linux-riscv64 hosts not verified; see [llvm report](llvm.md) (yellow) |
| Rust (rules_rs 0.2.4, rustc 1.100.0) | bootstrap and toolchain | Ubuntu rustc 1.93.1ubuntu1 on riscv64; rules_rs riscv64 status not verified; see [rust report](rust.md) (yellow) |
| Go (rules_go 0.62.0) | toolchain | Ubuntu golang-go 2:1.26~1; lockfile lists linux-riscv64 archives; see [go report](go.md) (green) |

Deep dive: Abseil is the only dependency with a confirmed riscv64 runtime failure. UnscaledCycleClock uses `rdcycle`, which became privileged after Linux 6.6, so it traps with SIGILL. Fix is abseil commit 7335a36 ([abseil#1644](https://github.com/abseil/abseil-cpp/issues/1644)); Bazel 8.x already has a newer abseil, per kxxt (single source) [NEEDS VERIFICATION]. The abseil version pinned in 7.x was not checked.

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#29043](https://github.com/bazelbuild/bazel/issues/29043) | add riscv release packages | open | P4 | No comments; maintainers lack bandwidth to review a PR |
| [#26986](https://github.com/bazelbuild/bazel/issues/26986) | [7.7.0] [7.6.1] Add support for riscv64 linux | open | soft-release-blocker | Milestone 7.7.1; no human comments |
| [#29290](https://github.com/bazelbuild/bazel/issues/29290) | The abseil is incompatible with risc-v platform in bazel7.4.1 | open | P4, bug | rdcycle SIGILL; no maintainer reply |
| [#23051](https://github.com/bazelbuild/bazel/issues/23051) | Illegal instruction (core dumped) in risc-v | open | P3, bug | Root cause identified; unfixed on 6.x and 7.x |
| [#23018](https://github.com/bazelbuild/bazel/issues/23018) | Cannot build Bazel 7.1.0 on RISC-V 64 (Lichee PI4A) | open | P3 | Fixed in 8.x per reporter |
| [#18738](https://github.com/bazelbuild/bazel/issues/18738) | Bootstrapping Bazel-6.0.0 from source in QEMU with RISCV image | open | unknown | Not read in detail |
| [#23162](https://github.com/bazelbuild/bazel/issues/23162) | bazel6.5.0 for risc-v | open | unknown | Not read in detail |
| [#12683](https://github.com/bazelbuild/bazel/issues/12683) | Supporting 64bit RISC-V | closed 2021-03-01 | P3 | Milestone "Platform support: RISC-V"; still collects comments |

Correctness bugs: the abseil rdcycle SIGILL (#23051, #29290) is the only one; it crashes at runtime on kernels newer than 6.6. Closed historical issues: [#19388](https://github.com/bazelbuild/bazel/issues/19388), [#19331](https://github.com/bazelbuild/bazel/issues/19331), [#14808](https://github.com/bazelbuild/bazel/issues/14808), [#12800](https://github.com/bazelbuild/bazel/issues/12800). Not verified: issue body details; statuses and several details rest on issue page summaries [NEEDS VERIFICATION].

## 12. Objections and Upstream Blockers

- Stated: RISC-V "isn't one of our prioritizes so far, but PRs are welcome!" (meteorcloudy, July 2024, [#23051](https://github.com/bazelbuild/bazel/issues/23051)). #29043 triaged P4 as out of scope or no bandwidth to review a PR (2026-03-25).
- Technical: the bootstrap needs an existing Bazel or the dist archive plus JDK 25 and Rust; prebuilt binaries face a chicken-and-egg problem; 7.x backports required many dependency bumps (rules_java, stardoc, rules_jvm_external, abseil) and hit CI lockfile failures ([PR #25699](https://github.com/bazelbuild/bazel/pull/25699)).
- Organizational: no riscv64 CI hardware in Bazel CI; backport to 7.x refused ("didn't make it for 7.7.0", offered 8.5.0 backport).
- Acceptance probability: small port patches have been accepted (#25236, #25745). Official binaries and CI have no maintainer owner; acceptance depends on an external contributor doing the work and funding CI [NEEDS VERIFICATION: inferred from maintainer statements].

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** distro

Justification: Step 0 does not apply (Bazel ships native binaries and a JDK), and there is no upstream riscv64 CI: the 10 [.github/workflows](https://github.com/bazelbuild/bazel/tree/master/.github/workflows) files and the [.bazelci](https://github.com/bazelbuild/bazel/tree/master/.bazelci) configs have no riscv64 job, and the [9.3.3 release](https://github.com/bazelbuild/bazel/releases/expanded_assets/9.3.3) has no riscv64 asset. Only the distribution floor applies: Ubuntu 26.04 and Debian ship bazel-bootstrap 4.2.3+ds-13, a Debian bootstrap build whose packaging patch status was not checked, so the floor is orange rather than yellow. The color is not red because upstream accepted riscv64 support ([5f74b9a](https://github.com/bazelbuild/bazel/commit/5f74b9a84f6270ae8ce9c5c6280d4c0e5428352f), 8.2.0 onward) and an 8.x bootstrap on riscv64 was reported working, but a maintainer said in 2024 that [RISC-V is not officially supported](https://github.com/bazelbuild/bazel/issues/12683). Confidence is medium: the data is as of 2026-12-04, and Debian patch contents and per-package test status are not verified.

Pending work that could change the grade:
- Open [#29043](https://github.com/bazelbuild/bazel/issues/29043) asks for riscv release packages (P4, no bandwidth to review a PR).
- Open [#26986](https://github.com/bazelbuild/bazel/issues/26986) is the 7.x backport request, since PR #25699 was closed unmerged on 2025-11-17.
- Open [#29290](https://github.com/bazelbuild/bazel/issues/29290) and [#23051](https://github.com/bazelbuild/bazel/issues/23051) are the abseil rdcycle SIGILL on 6.x and 7.x, fixed in 8.x by a newer abseil.
- Open [#23018](https://github.com/bazelbuild/bazel/issues/23018), [#18738](https://github.com/bazelbuild/bazel/issues/18738) and [#23162](https://github.com/bazelbuild/bazel/issues/23162) are older build reports.
- There is no RISE involvement: no RISE blog post, runner use or funded work mentions Bazel.
- The grade could rise to yellow if the Debian packaging is confirmed to carry no riscv64 patches (clean-distro-build). It could rise further if upstream Bazel CI adds a riscv64 job or publishes riscv64 binaries.

## 14. Investment Analysis

RISE check first: the RISE blog sitemap (42 posts, 2024-05-15 to 2026-11-23) has no "bazel" match; the wheel builder does not list Bazel; the runner announcements ([2026-03-24](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/), [2026-05-12](https://riseproject.dev/2026/05/12/rise-risc-v-runners-six-weeks-in/)) do not mention Bazel. No riseproject-dev repository for Bazel is known (Not verified: full org repository list) [NEEDS VERIFICATION]. The only link is a RISE wiki page on [building TensorFlow for RISC-V](https://lf-rise.atlassian.net/wiki/spaces/HOME/pages/83263490/Building+TensorFlow+for+RISC-V), a TensorFlow how-to, not Bazel port work. No work is already covered. Effort figures below are estimates, not sourced.

### 14.1 Functional Enablement

Add riscv64 to the seccomp filter in seccomp_exec.cc and linux-sandbox.cc. Verify the dependency chain (rules_python, rules_java, Rust toolchain, hermetic LLVM prebuilts for riscv64 hosts) on master. Confirm the bootstrap fix location on master (see Section 2 discrepancy). Verify the distro patch state in Debian.

### 14.2 Performance Optimization

Data not available: no benchmark data exists. Bazel has no SIMD code of its own. The BLAKE3 RVV gap ([BLAKE3#484](https://github.com/BLAKE3-team/BLAKE3/issues/484)) could matter for hashing speed but is unmeasured.

### 14.3 CI/CD Infrastructure

Add a riscv64 Bazel CI job (native runner or RISE runner) that bootstraps from the dist archive and runs a test subset. Upstream maintainers stated no bandwidth to review a PR for packaging, so a sponsor must carry the review cost.

### 14.4 Ecosystem Enablement

Publish riscv64 release binaries ([#29043](https://github.com/bazelbuild/bazel/issues/29043)); refresh the Ubuntu bazel-bootstrap package from 4.2.3 toward Debian's 7.7.1; push a 7.x backport ([#26986](https://github.com/bazelbuild/bazel/issues/26986)) if 7.x users matter.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Verify native riscv64 bootstrap of 8.x/9.x/10.x and record the procedure | 2 | Sponsor engineer | High |
| Functional | Add riscv64 to seccomp filter and sandbox | 2 | Sponsor engineer with Bazel team review | Medium |
| CI/CD | riscv64 CI job on a native runner | 4 | Sponsor with Bazel Green Team | High |
| Distribution | riscv64 release binaries in build_bazel_binaries.yml | 4 | Sponsor with Bazel maintainers | High |
| Distribution | Update Ubuntu bazel-bootstrap and confirm Debian patch state | 2 | Distro maintainers | Medium |
| Functional | 7.x backport of the riscv64 stack (#26986) | 3 | Sponsor engineer | Low |
| Performance | Measure Bazel riscv64 vs arm64; evaluate BLAKE3 RVV | 3 | Sponsor engineer | Low |

## 15. References

- [Bazel repository](https://github.com/bazelbuild/bazel) and [homepage](https://bazel.build/)
- [Issue #12683, Supporting 64bit RISC-V](https://github.com/bazelbuild/bazel/issues/12683)
- [Issue #23018](https://github.com/bazelbuild/bazel/issues/23018)
- [Issue #23051](https://github.com/bazelbuild/bazel/issues/23051)
- [Issue #29290](https://github.com/bazelbuild/bazel/issues/29290)
- [Issue #29043](https://github.com/bazelbuild/bazel/issues/29043)
- [Issue #26986](https://github.com/bazelbuild/bazel/issues/26986)
- [Issue #18738](https://github.com/bazelbuild/bazel/issues/18738)
- [Issue #23162](https://github.com/bazelbuild/bazel/issues/23162)
- [Issue #23057](https://github.com/bazelbuild/bazel/issues/23057)
- [Issue #19388](https://github.com/bazelbuild/bazel/issues/19388)
- [Issue #19331](https://github.com/bazelbuild/bazel/issues/19331)
- [Issue #14808](https://github.com/bazelbuild/bazel/issues/14808)
- [Issue #12800](https://github.com/bazelbuild/bazel/issues/12800)
- [PR #13057](https://github.com/bazelbuild/bazel/pull/13057)
- [PR #25236](https://github.com/bazelbuild/bazel/pull/25236)
- [PR #25699](https://github.com/bazelbuild/bazel/pull/25699)
- [PR #25745](https://github.com/bazelbuild/bazel/pull/25745)
- [Commit 1c29dff](https://github.com/bazelbuild/bazel/commit/1c29dff364fd34d7e6158c812cfd6d96f66be747)
- [Commit 5f74b9a](https://github.com/bazelbuild/bazel/commit/5f74b9a84f6270ae8ce9c5c6280d4c0e5428352f)
- [Commit 1bdb57c](https://github.com/bazelbuild/bazel/commit/1bdb57c592855eb6b7948ac080ef5090cea48bf7)
- [Commit 30789d1](https://github.com/bazelbuild/bazel/commit/30789d19b83025d021dabece6d17565d9baec582)
- [Bazel 9.3.3 release assets](https://github.com/bazelbuild/bazel/releases/expanded_assets/9.3.3)
- [Bazel GitHub workflows](https://github.com/bazelbuild/bazel/tree/master/.github/workflows) and [.bazelci](https://github.com/bazelbuild/bazel/tree/master/.bazelci)
- [rules_python PR #1907](https://github.com/bazel-contrib/rules_python/pull/1907)
- [abseil-cpp issue #1644](https://github.com/abseil/abseil-cpp/issues/1644), [#1702](https://github.com/abseil/abseil-cpp/issues/1702), [#2002](https://github.com/abseil/abseil-cpp/issues/2002)
- [BLAKE3 issue #484](https://github.com/BLAKE3-team/BLAKE3/issues/484)
- [zstd-jni issue #284](https://github.com/luben/zstd-jni/issues/284)
- [grpc issue #41591](https://github.com/grpc/grpc/issues/41591)
- [protobuf issue #12266](https://github.com/protocolbuffers/protobuf/issues/12266)
- [RISE members](https://riseproject.dev/members/)
- [RISE runners announcement](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/)
- [RISE runners six weeks in](https://riseproject.dev/2026/05/12/rise-risc-v-runners-six-weeks-in/)
- [RISE wiki, Building TensorFlow for RISC-V](https://lf-rise.atlassian.net/wiki/spaces/HOME/pages/83263490/Building+TensorFlow+for+RISC-V)
- [Debian bazel-bootstrap sources](https://sources.debian.org/src/bazel-bootstrap/)
- [Debian riscv list, 2020-12](https://lists.debian.org/debian-riscv/2020/12/msg00007.html)
- [Debian bazel list, 2021-03](https://lists.debian.org/debian-bazel/2021/03/msg00002.html)
