---
title: Docker Official Images
parent: Project Reports
color: yellow
dependencies:
  - name: Alpine Linux
    relation: runtime-dependency
    criticality: critical
  - name: busybox
    relation: runtime-dependency
    criticality: optional
  - name: Rocky Linux
    relation: runtime-dependency
    criticality: optional
  - name: BuildKit
    relation: build-dependency
    criticality: critical
  - name: Docker
    relation: runtime-dependency
    criticality: critical
  - name: containerd
    relation: runtime-dependency
    criticality: optional
  - name: Debian
    relation: runtime-dependency
    criticality: critical
  - name: Ubuntu
    relation: runtime-dependency
    criticality: critical
  - name: AlmaLinux
    relation: runtime-dependency
    criticality: optional
  - name: bashbrew
    relation: build-dependency
    criticality: critical
---

{% include dependency-graph.html slug="dependencies" subset="docker-official-images" %}

# Docker Official Images

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** yellow (build-only-ci)<br/>
**Scope:** RISC-V (riscv64/linux) support status for Docker Official Images<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Docker Official Images is a curated set of container images hosted on Docker Hub. The program is defined by the [docker-library/official-images](https://github.com/docker-library/official-images) repository. It is a metadata and CI repository, not a software project with a build system. It contains 141 files in `library/` (one bashbrew manifest per image, each pointing to a per-image git repository), `test/` scripts, shell lint scripts such as `naughty-from.sh`, and a `Dockerfile` for the CI helper image. It has no CMakeLists.txt, setup.py, go.mod, Cargo.toml or package.json at the root, and no GitHub releases ([releases page](https://github.com/docker-library/official-images/releases) reports none).

Governance: there is no foundation. The repository sits under the docker-library GitHub organization and is owned by `@docker-library/maintainers` per `.github/CODEOWNERS`. Each library file lists its own maintainers (often upstream vendors), and the core team gates changes by PR review. License is Apache-2.0. The statement that Docker, Inc. sponsors the program is not verified against a primary source [NEEDS VERIFICATION]. Top committers over the whole history are yosifkit (Joseph Ferguson, 11862 commits), Tianon Gravi (8958) and the Docker Library Bot (5552, automation). The employers of the two human maintainers were not verified.

Community stance on new ports: open and per-image opt-in. Image maintainers add `riscv64` to a tag's `Architectures` field when the base image and upstream support it. A tag's Architectures must be a strict subset of its FROM image's Architectures, so riscv64 availability propagates from base images such as Debian, Alpine and Ubuntu. No separate approval process, SUPPORT file or PLATFORMS document exists. Maintainer replies to riscv64 requests are pragmatic: upstream-dependent, hardware-limited, and slow builders ([#16302](https://github.com/docker-library/official-images/issues/16302), [#19677](https://github.com/docker-library/official-images/issues/19677)).

Official status: the [README](https://github.com/docker-library/official-images/blob/master/README.md) lists riscv64 under "Other architectures built by official images (but not officially supported by Docker, Inc.)", with images published in the [riscv64 Hub namespace](https://hub.docker.com/u/riscv64/). Architectures officially supported by Docker, Inc. are arm32v6, arm32v7, arm64v8, amd64 and windows-amd64.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2020-09-28 | Issue #8794 requests riscv64 for all official images. Tianon says donated suitable hardware would help (not microSD dev boards) and recommends the SiFive HiFive Unmatched. | [#8794](https://github.com/docker-library/official-images/issues/8794) |
| 2021-07-07 | Tianon Gravi commits "Update bashbrew-version for riscv64 support", "Add Debian riscv64 builds" and "Add riscv64 to README" (first riscv commits per git log). | git log at HEAD c036bdba3f33 (2026-12-03) |
| 2021-07-09 | PR "Add Debian riscv64 builds" merged. | [#10502](https://github.com/docker-library/official-images/pull/10502) |
| 2021-07-26 | PR "ubuntu: add riscv64 images and update images" merged. | [#10610](https://github.com/docker-library/official-images/pull/10610) |
| 2021-08-04 | PR "alpine: edge snapshot 20210804 and add riscv64" merged. | [#10669](https://github.com/docker-library/official-images/pull/10669) |
| 2022-09-27 | Issue "riscv64 image of Debian neither running nor could be pulled" closed. No `latest`; riscv64 was built only for sid/experimental/unstable because it was not yet an official Debian port. | [#13228](https://github.com/docker-library/official-images/issues/13228) |
| 2024-02-26 | "More RISC-V builds - how can I help?" closed. Tianon: alpine:3.19 lacks riscv64, upstream-dependent. | [#16302](https://github.com/docker-library/official-images/issues/16302) |
| 2024-05-24 | Incident: Alpine 3.20 seccomp issues on arm32v6, arm32v7, i386, riscv64, ppc64le (closed; details not verified). | [#16830](https://github.com/docker-library/official-images/issues/16830) |
| 2024-06-04 | PR "caddy: Add riscv64 support" merged. | [#16916](https://github.com/docker-library/official-images/pull/16916) |
| 2024-07-22 | Ubuntu 24.04 riscv64 tag request closed (Tianon: Ubuntu image issues go to Canonical). PR for Postfixadmin riscv64 merged. | [#17213](https://github.com/docker-library/official-images/issues/17213), [#17221](https://github.com/docker-library/official-images/pull/17221) |
| 2024-08-23 | PR "eclipse-temurin: add support for riscv64" merged (Ubuntu Noble only). Post-merge build failed with RISCV_FLUSH_ICACHE EPERM from a seccomp profile arch-filter bug (moby/moby#48454, fix moby/moby#48455). Tianon backported the fix to BuildKit (tianon/dockerfiles#800), shipped via #17537. | [#17403](https://github.com/docker-library/official-images/pull/17403) |
| 2024-11-13 | Issue on BuildKit provenance making arch repos (e.g. riscv64/alpine:3.20) platform-bound opened; still open. | [#17896](https://github.com/docker-library/official-images/issues/17896) |
| 2024-12-03 | PR "nginx: added riscv64 to Alpine images" merged. | [#18005](https://github.com/docker-library/official-images/pull/18005) |
| 2025-08-12 | PR "Reject riscv64 for images from Ubuntu 25.10+" merged. | [#19653](https://github.com/docker-library/official-images/pull/19653) |
| 2025-08-13 | Issue "Should riscv64 be a supported architecture for official language images?" closed. python:3-slim-trixie had no riscv64 manifest; build queue full, especially riscv64. | [#19677](https://github.com/docker-library/official-images/issues/19677) |
| 2025-08-26 | PR "feat(rust): Support riscv64 on Trixie" merged. | [#19757](https://github.com/docker-library/official-images/pull/19757) |
| 2026-01-14 | Traefik v3.6.7 index missing architectures; riscv64 expected to "take a long time" because one physical machine works through a backlog. | [#20642](https://github.com/docker-library/official-images/issues/20642) |
| 2026-08-20 | Issue on OCI platform variants for amd64, ppc64le, riscv opened; open. | [#22107](https://github.com/docker-library/official-images/issues/22107) |
| 2026-11-30 | PR adding riscv64 to eclipse-temurin 17 and 25 merged (earlier attempts #22862, #22875 closed unmerged). | [#22886](https://github.com/docker-library/official-images/pull/22886) |

Key contributors: Tianon Gravi and Joseph Ferguson (yosifkit), core maintainers who enabled riscv64 in 2021; gdams (Adoptium, eclipse-temurin riscv64).
Is it fully upstream: yes, in the sense that riscv64 is a valid first-class `Architectures` value in bashbrew and in this repository. It is not officially supported by Docker, Inc. There is no master riscv64 tracking issue; the closest items are #8794 (closed), #19677 (closed) and #22107 (open).

## 3. Upstream Support Tier

No formal tier policy exists. Support is expressed per library file through the `Architectures` field (default amd64 only), validated against the list in bashbrew's oci-platform.go. The README distinguishes architectures officially supported by Docker, Inc. from "other architectures built by official images (but not officially supported by Docker, Inc.)", and riscv64 is in the second group.

Evidence: the repository's own PR CI has no riscv64 job (see Section 7). riscv64 images are built on Docker Official Images builders outside this repository and published to the riscv64 Hub namespace [NEEDS VERIFICATION: build-farm facts come from maintainer issue comments only, not from workflow files]. No release-blocking policy applies to riscv64.

| Aspect | amd64 | arm64 (arm64v8) | riscv64 |
|---|---|---|---|
| Docker, Inc. official support | Yes | Yes | No ("not officially supported by Docker, Inc.") |
| Library files listing the arch (of 141) | 134 | 130 | 50 |
| Hub namespace | library (default) | arm64v8 | [riscv64](https://hub.docker.com/u/riscv64/) |
| Repo PR CI runs the arch | Yes (ubuntu-latest) | No arm runner found in workflows | No |
| Build capacity | Not examined | Not examined | One physical machine, backlog (yosifkit 2026-01-14) |

The coverage counts (134, 130, 50) were counted from the library files at HEAD c036bdba3f33 [NEEDS VERIFICATION].

## 4. Technical Architecture and RISC-V-Specific Subsystems

The repository has no architecture-specific code in the usual sense. The tree contains no `.S` or `.s` files, no `arch/` directories, and zero matches for "rvv" or "vfloat32m1_t". The only riscv content outside `library/` is:

- `naughty-from.sh` (lines 15-35): a complete policy check. If `BASHBREW_ARCH=riscv64` and the base image is `ubuntu:*`, only 22.04/jammy, 24.04/noble and 25.04/plucky are allowed. Newer bases are flagged with "DOI cannot support riscv64 on Ubuntu 25.10+ since it uses RVA23 and hardware does not exist yet", citing [Launchpad bug 2111715](https://bugs.launchpad.net/ubuntu/+source/ubuntu-release-upgrader/+bug/2111715). The only ISA profile referenced is RVA23, as a reason for non-support.
- `README.md` lines 73 and 318: documentation of the namespace and the valid architecture value.
- 50 `library/` files with `riscv64` in `Architectures:` lines, and per-arch fields such as `riscv64-GitFetch: refs/heads/dist-riscv64`, `riscv64-GitCommit` and `riscv64-Directory`.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| bashbrew `Architectures` handling | Full | Full | Full (valid value) |
| Ubuntu-based images | Full | Full | Partial: 22.04, 24.04, 25.04 only; 25.10+ rejected (RVA23) |
| Platform `variant` field | amd64v3 requested, under discussion | Supported | Missing; deferred until containerd and Docker support it (#22107) |
| Test suite and naughty checks | Generic | Generic | Generic (no riscv-specific code) |

No JIT, SIMD, crypto or GC barrier code exists in this repository. Those live in the images' upstream projects.

## 5. Build System, Cross-Compilation, and Toolchain

Data not available: exact cmake/configure commands, compiler minimums and cross toolchain files. None of BUILDING.md, INSTALL, docs/, CMakeLists.txt, cmake/, Dockerfile.riscv64 or .ci/ exist in the repository.

The root `Dockerfile` is the CI helper image: `FROM oisupport/bashbrew:base`, with apt packages ca-certificates, wget, git, gawk, bzip2 and jq, plus `crane` copied from a digest-pinned `gcr.io/go-containerregistry/crane` image. It has no riscv reference. The riscv64 status of `oisupport/bashbrew:base` was not checked.

How riscv64 images are built: the README points to the [docker-library FAQ](https://github.com/docker-library/faq#an-images-source-changed-in-git-now-what) and [meta-scripts](https://github.com/docker-library/meta-scripts). Not verified: the build mechanism beyond maintainer comments [NEEDS VERIFICATION]. Per yosifkit (2024-08-27) in [#17403](https://github.com/docker-library/official-images/pull/17403): cross-builds are not possible, "none of our build hosts are setup with qemu user mode emulation." The builds therefore run natively on riscv64 hardware. No QEMU use is documented in the repository.

Rules from the README for multi-arch Dockerfiles: one Dockerfile per library entry usable across architectures; detect architecture with `dpkg --print-architecture` or `apk --print-arch`, and `uname` only as a fallback.

Known build failure: after eclipse-temurin riscv64 merged, the build failed with "RISCV_FLUSH_ICACHE not available; error='Operation not permitted' (errno=EPERM)". Root cause was the Moby seccomp profile's `includes.arches: riscv64` filter lacking a riscv64 mapping (moby/moby#48454, fix moby/moby#48455). Tianon backported the fix to BuildKit ([#17403](https://github.com/docker-library/official-images/pull/17403)).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Library files with the arch (of 141) | 134 | 130 | 50 |
| Official Docker, Inc. support | Yes | Yes | No |
| Ubuntu 25.10+ based images | Yes | Yes | Blocked (RVA23 hardware absent) |
| Platform variant | In discussion | Yes | Not supported by containerd/Docker |
| Build speed | Not examined | Not examined | Slow, single machine backlog |

Functional gaps:
- 91 of 141 library files have no riscv64, including node, mysql, mariadb, mongo, openjdk, gcc, swift, elixir, erlang, haskell, julia, kong, clickhouse and elasticsearch [NEEDS VERIFICATION: image list not cross-checked].
- Ubuntu 25.10+ riscv64 images cannot be built until RVA23 build hardware exists ([#19653](https://github.com/docker-library/official-images/pull/19653)).
- python:3-slim-trixie lacked a riscv64 manifest on 2025-08-13 while debian:trixie-slim had one ([#19677](https://github.com/docker-library/official-images/issues/19677)). Incomplete manifests were also reported for traefik ([#20642](https://github.com/docker-library/official-images/issues/20642)), Dart ([#19863](https://github.com/docker-library/official-images/issues/19863)) and maven ([#19313](https://github.com/docker-library/official-images/issues/19313)); these were closed and their details are not verified.
- Setting `variant` on riscv64 images would make them "disappear" from Docker/containerd clients (tianon, [#22107](https://github.com/docker-library/official-images/issues/22107)).

Performance gaps: Data not available: no benchmarks were found, and no GitHub issues matching "riscv64 performance" exist. The only speed evidence is qualitative: the riscv64 builder is slow and the queue is backlogged.

Security hardening gaps: the seccomp arch-mapping bug above (fixed in Moby and backported to BuildKit). No other hardening gap was found.

NaN / floating-point semantics: none found; no matching issues were found for "riscv nan floating".

## 7. CI/CD Infrastructure

At HEAD c036bdba3f33 (2026-12-03), `.github/workflows` contains exactly `generate.sh`, `munge-pr.yml`, `naughty.sh`, `test-pr.yml` and the `.bashbrew/action.yml` composite action. `.github/` contains no riscv or risc-v reference. No `.gitlab-ci.yml`, `Jenkinsfile` or `.cirrus.yml` exists.

- `test-pr.yml` runs on `pull_request`; `munge-pr.yml` on `pull_request_target`. No push, schedule or workflow_dispatch trigger.
- Jobs run on `ubuntu-latest` (x86_64). The `test` job uses `runs-on: ${{ matrix.os }}`, with the matrix generated by `generate.sh`, which calls the upstream bashbrew `github-actions/generate.sh` and special-cases only `windows-` entries (`BASHBREW_ARCH=windows-amd64`). What matrix.os resolves to for non-Windows entries was not inspected.
- No riscv64 runner, no QEMU or binfmt setup, no arch matrix key.
- `naughty.sh` is a static lint of library files; it does not build riscv64.
- The bashbrew action installs bashbrew v0.1.14 and has no arch-specific steps.

Outside this repository, riscv64 images are built by the Docker Official Images builders on one physical machine, per [#20642](https://github.com/docker-library/official-images/issues/20642) and [#19677](https://github.com/docker-library/official-images/issues/19677) [NEEDS VERIFICATION: not confirmed in workflow files or meta-scripts].

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| PR CI in this repo | ubuntu-latest | No arm runner found | None |
| Native build hardware | Not examined | Not examined | One physical machine (maintainer statement) |
| QEMU | n/a | n/a | Not used (maintainer statement, 2024-08-27) |
| Test execution (`test/run.sh`) | Runner arch | Not found | None found |

RISE: no RISE involvement with this program was found. riseproject.dev blog titles, RSS feed, site search, the members page and the wheel_builder page contain no reference to Docker Official Images, and no matching repositories were found in the riseproject-dev organization (full org list not available). Adjacent only: [RISE RISC-V runners](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/) (label `ubuntu-24.04-riscv`, Scaleway bare metal, Docker-in-Docker, announced 2026-03-24) are available to others; Docker, Inc. is not in the [RISE member list](https://riseproject.dev/members/).

## 8. Distribution and Release Status

Docker Official Images is not an installable package. The project has no GitHub releases, no PyPI package (none at [pypi.org](https://pypi.org/pypi/docker-official-images/json) or in the RISE GitLab index), and no match on packages.ubuntu.com for Ubuntu 26.04 [NEEDS VERIFICATION: site not reachable on re-check].

The deliverable is container images. riscv64 images are published in the [riscv64 Hub namespace](https://hub.docker.com/u/riscv64/) (pages exist for debian, alpine, python, golang, rust, nginx, httpd, php, busybox, caddy, eclipse-temurin, joomla, registry, solr, almalinux, rockylinux, ubuntu) [NEEDS VERIFICATION: namespace page list not confirmed]. Multi-arch indexes fill as architecture builds finish, so riscv64 may appear well after other architectures ([#20642](https://github.com/docker-library/official-images/issues/20642)).

What a user must do: pull with an explicit platform, for example `docker pull --platform=linux/riscv64 <image>`. If the image's library file lists no riscv64, the pull fails with "no matching manifest for linux/riscv64 in the manifest list entries". For riscv64/* per-architecture repos, a BuildKit provenance side effect makes them platform-bound; the documented workaround is `--platform=linux/riscv64 docker.io/alpine` ([#17896](https://github.com/docker-library/official-images/issues/17896)). Ubuntu images stop at 25.04; Canonical builds Ubuntu riscv64 images separately ([Launchpad bug 2039333](https://bugs.launchpad.net/bugs/2039333)) [NEEDS VERIFICATION: not confirmed from a primary page].

## 9. Dependencies

Dependency facts for the base images come from library file contents and issue titles. Data not available: dependency graph data.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| Alpine Linux | runtime-dependency, critical | Yes, riscv64 in library/alpine (10 lines); Alpine 3.20 supports riscv64 (kasperk81, #16302) | Not found | Yes, riscv64 images published; 3.19 lacked it | Upstream-dependent; #16830 seccomp incident (closed) |
| busybox | runtime-dependency, optional | Yes, glibc and uclibc riscv64 entries (19 lines) | Not found | Yes | None open |
| Rocky Linux | runtime-dependency, optional | Yes, riscv64 in library/rockylinux | Not found | Yes (riscv64/rockylinux page exists) [NEEDS VERIFICATION] | None found |
| BuildKit | build-dependency, critical | Yes, riscv64 builds in use; seccomp fix backported (tianon/dockerfiles#800, #17537) | Not found | Not verified | Open #17896 (provenance side effect) |
| Docker | runtime-dependency, critical | Not verified | Not found | Moby seccomp fix moby/moby#48455 | Variant support lacking (#22107) |
| containerd | runtime-dependency, optional | Not verified | Not found | Not verified | Variant handling for riscv64 not supported (#22107) |
| Debian | runtime-dependency, critical | Yes, branch `dist-riscv64` (library/debian, 21 lines); Trixie released with riscv64 | Not found | Yes | No `latest` in 2022 (#13228, closed) |
| Ubuntu | runtime-dependency, critical | Partial: 22.04, 24.04, 25.04 | Not found | Yes up to 25.04 | 25.10+ rejected, RVA23 (#19653) |
| AlmaLinux | runtime-dependency, optional | Yes, riscv64 in library/almalinux | Not found | Yes (auto-update PR #20929 carries it) | None found |
| bashbrew | build-dependency, critical | Pure Go; riscv64 is in its architecture list; binary not verified | Not found | Not verified | No riscv64 issues found in docker-library/bashbrew |

Indirect dependencies found in the CI helper `Dockerfile` and `diff-pr.sh`, checked against the Ubuntu 26.04 riscv64 package index at ports.ubuntu.com on 2026-12-04:

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| crane (go-containerregistry) | registry client for diff-pr.sh | Source package `golang-github-google-go-containerregistry-dev` 0.20.1+ds1-1build1 present; no `crane` binary package in main/universe; image riscv64 variant not verified | Not examined | Unknown | 8 riscv64-matching issues in google/go-containerregistry, none a blocker by title |
| jq | JSON processing | Yes, 1.8.1-4ubuntu1 | Not examined | Yes | None found |
| git | source cloning | Yes, 1:2.53.0-1ubuntu1 | Not examined | Yes | None found |
| wget | downloads | Yes, 1.25.0-2ubuntu4 | Not examined | Yes | None found |
| gawk | text processing | Yes, 1:5.3.2-1ubuntu1 | Not examined | Yes | None found |
| bzip2 | compression | Yes, 1.0.8-6build2 | Not examined | Yes | None found |
| ca-certificates | TLS trust store | Yes, 20260223 | Not examined | Yes | None found |

Deep-dive: no dependency here is a JIT, SIMD or numerics library. The critical risks are the base images (Ubuntu 25.10+ blocked, builder capacity) and client support for platform variants.

## 10. Ecosystem Status

The dependent ecosystem is the 141 images in `library/`, each of which must be enabled for riscv64 separately.

- Coverage: 50 of 141 library files list riscv64 (about 35%), against 134 for amd64 and 130 for arm64v8.
- Included: adminer, almalinux, alpine, alt, bash, buildpack-deps, busybox, caddy, composer, dart, debian, docker, drupal, eclipse-temurin, friendica, golang, gradle, groovy, haproxy, hello-world, httpd, hylang, irssi, joomla, matomo, maven, memcached, monica, nextcloud, nginx, perl, php, phpmyadmin, postfixadmin, postgres, python, rabbitmq, redis, redmine, registry, rockylinux, ruby, rust, solr, spiped, tomcat, traefik, ubuntu, wordpress, yourls.
- Absent: node, mysql, mariadb, mongo, openjdk, gcc, swift, elixir, erlang, haskell, julia, kong, clickhouse, elasticsearch and others (91 files in total).
- Enabling an image is a one-line change to its library file once the base image and upstream support it, for example [#22886](https://github.com/docker-library/official-images/pull/22886) for eclipse-temurin 17 and 25.
- RISE wheel builder: not applicable; no PyPI package exists for this project.
- Shared infrastructure: the single riscv64 builder is shared by all 50 images, so each Debian or Alpine rebuild competes for the same queue ([#19677](https://github.com/docker-library/official-images/issues/19677)).

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#22107](https://github.com/docker-library/official-images/issues/22107) | Image variants for amd64, ppc64le, riscv (and not just arm64) | Open | Medium | Variant on riscv64 deferred until containerd and Docker support it; test image fails with "no matching manifest" |
| [#17896](https://github.com/docker-library/official-images/issues/17896) | Platform now added in manifest for platform specific images | Open | Medium | BuildKit provenance side effect; riscv64/alpine 3.20 failed on amd64 under qemu (cavokz, 2024-11-16); maintainers say not easily fixable |
| [#19677](https://github.com/docker-library/official-images/issues/19677) | Should riscv64 be a supported architecture for official language images? | Closed 2025-08-13 | Medium | Missing python riscv64 manifest; queue backlog |
| [#20642](https://github.com/docker-library/official-images/issues/20642) | traefik:v3.6.7 missing multi-architecture support | Closed 2026-01-14 | Low | riscv64 slow, single machine |
| [#16830](https://github.com/docker-library/official-images/issues/16830) | [incident] Alpine 3.20 seccomp issues (arm32v6, arm32v7, i386, riscv64, ppc64le) | Closed 2024-05-24 | Medium | Details not verified |
| [#13228](https://github.com/docker-library/official-images/issues/13228) | riscv64 image of Debian neither running nor could be pulled | Closed 2022-09-27 | Low | Debian was unofficial port then |
| [#20038](https://github.com/docker-library/official-images/issues/20038), [#19863](https://github.com/docker-library/official-images/issues/19863), [#19313](https://github.com/docker-library/official-images/issues/19313) | Python 3.14 builds, Dart manifests, maven manifest | Closed | Low | Details not verified |

Correctness bugs: no open correctness or performance bug specific to a riscv64 image was found. The only correctness-type bug found was the seccomp RISCV_FLUSH_ICACHE EPERM failure in [#17403](https://github.com/docker-library/official-images/pull/17403), fixed via moby/moby#48455 and the BuildKit backport.

## 12. Objections and Upstream Blockers

- Stated objections: none to riscv64 in principle. Tianon's 2021 position was that suitable hardware would help; in 2024 he said riscv64 in alpine:3.19 was "nothing we'll do here" because it depended on upstream ([#16302](https://github.com/docker-library/official-images/issues/16302)).
- Technical blockers: RVA23 hardware for Ubuntu 25.10+ ([#19653](https://github.com/docker-library/official-images/pull/19653), "When we have a way to build a riscv64 image with RVA23 profile, we can reconsider this"); platform variant support in containerd and Docker ([#22107](https://github.com/docker-library/official-images/issues/22107)); BuildKit provenance side effect ([#17896](https://github.com/docker-library/official-images/issues/17896)).
- Organizational blockers: builder capacity (one physical machine, backlog) and lack of Docker, Inc. official support. Stated by yosifkit on 2026-01-14 and tianon on 2025-08-13 [NEEDS VERIFICATION: maintainer comments only].
- Acceptance probability: riscv64 enablement is accepted and ongoing (eclipse-temurin 17 and 25 merged 2026-11-30). Promotion to officially supported status has no stated path; Data not available: no issue or document proposing it was found.

## 13. Readiness Assessment

- **Color:** yellow (build-only-ci)
- **Release provider:** upstream

Justification: the repo's own PR CI ([.github/workflows](https://github.com/docker-library/official-images/tree/master/.github/workflows)) has no riscv64 job (x86_64 runners only, no QEMU, zero "riscv" matches). riscv64 images are nonetheless built natively by the Docker Official Images builders on one physical machine and published to the [riscv64 Hub namespace](https://hub.docker.com/u/riscv64/), per maintainer statements in [#20642](https://github.com/docker-library/official-images/issues/20642) and [#19677](https://github.com/docker-library/official-images/issues/19677). 50 of 141 library files list riscv64, and the [README](https://github.com/docker-library/official-images/blob/master/README.md) calls it "not officially supported by Docker, Inc.". This is graded yellow (build confirmed, no test evidence). The build-farm facts come from issue comments, not workflow files, so they are [NEEDS VERIFICATION].

Pending work that could change the grade:
- Open: [#22107](https://github.com/docker-library/official-images/issues/22107), where riscv64 platform variants are deferred until containerd and Docker support them, and [#17896](https://github.com/docker-library/official-images/issues/17896), a BuildKit provenance side effect that breaks riscv64/* repos under qemu.
- Merged: [#22886](https://github.com/docker-library/official-images/pull/22886) (2026-11-30) adds riscv64 to eclipse-temurin 17 and 25. [#19653](https://github.com/docker-library/official-images/pull/19653) blocks riscv64 for Ubuntu 25.10+ images until RVA23 build hardware exists.
- No master riscv64 tracking issue. No RISE involvement found beyond RISE runners, which provide Docker-in-Docker CI for others.
- To reach green, the project would need documented riscv64 build and test infrastructure, for example in docker-library/meta-scripts, which is not verified. Not verified: distro tracker status and project-reports/reports/ data.

## 14. Investment Analysis

RISE check: no RISE work or funding for Docker Official Images was found (blog, RSS, site search, members page, wheel_builder page, and a riseproject-dev repository search). The RISE RISC-V runners are available as Docker-in-Docker CI infrastructure but are not specific to this program. Effort figures below are estimates for planning, not derived from sources [NEEDS VERIFICATION].

### 14.1 Functional Enablement

- Add riscv64 to library files for high-demand images missing it (for example node, mysql, mariadb, mongo, openjdk), contingent on upstream riscv64 support. Each is a library-file change plus any upstream Dockerfile fix.
- Track Ubuntu 25.10+ RVA23 build hardware so that [#19653](https://github.com/docker-library/official-images/pull/19653) can be reverted.
- Contribute riscv64 platform variant support to containerd and Docker ([#22107](https://github.com/docker-library/official-images/issues/22107)).

### 14.2 Performance Optimization

Not applicable as a code task: the repository has no per-architecture code. Build throughput is limited by the single riscv64 builder; adding builder capacity is covered under 14.3.

### 14.3 CI/CD Infrastructure

- Provide additional riscv64 build hardware to the Docker Official Images builders, including RVA23-capable hardware.
- Add riscv64 build and test coverage for the repo, for example a job on the RISE RISC-V runners, or documentation of the existing builder in meta-scripts.

### 14.4 Ecosystem Enablement

- Work through the 91 library files without riscv64, prioritized by usage.
- Verify riscv64 binaries or images for bashbrew and crane, which the CI tooling uses.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | riscv64 for top missing images (per image, upstream-dependent) | 2-4 per image | Chip vendor with image maintainers | High |
| Functional | containerd and Docker riscv64 platform variant support | 6-10 | Chip vendor with containerd/Moby | Medium |
| Functional | Ubuntu 25.10+ riscv64 base once RVA23 hardware exists | 2-4 | Docker library maintainers | Medium |
| CI/CD | Additional and RVA23 riscv64 builder hardware | 4-8 plus hardware | Chip vendor with Docker library maintainers | Critical |
| CI/CD | riscv64 build and test job or documentation in meta-scripts | 2-4 | Chip vendor | High |
| Ecosystem | Verify bashbrew and crane riscv64 binaries | 1-2 | Chip vendor | Low |

## 15. References

- [docker-library/official-images repository](https://github.com/docker-library/official-images)
- [README.md](https://github.com/docker-library/official-images/blob/master/README.md)
- [.github/workflows](https://github.com/docker-library/official-images/tree/master/.github/workflows)
- [Releases page](https://github.com/docker-library/official-images/releases)
- [riscv64 Docker Hub namespace](https://hub.docker.com/u/riscv64/)
- [docker/stackbrew README](https://github.com/docker/stackbrew)
- [docker-library/meta-scripts](https://github.com/docker-library/meta-scripts)
- [docker-library FAQ](https://github.com/docker-library/faq#an-images-source-changed-in-git-now-what)
- [Issue #8794](https://github.com/docker-library/official-images/issues/8794)
- [Issue #13228](https://github.com/docker-library/official-images/issues/13228)
- [Issue #16302](https://github.com/docker-library/official-images/issues/16302)
- [Issue #16830](https://github.com/docker-library/official-images/issues/16830)
- [Issue #17213](https://github.com/docker-library/official-images/issues/17213)
- [Issue #17896](https://github.com/docker-library/official-images/issues/17896)
- [Issue #19313](https://github.com/docker-library/official-images/issues/19313)
- [Issue #19677](https://github.com/docker-library/official-images/issues/19677)
- [Issue #19863](https://github.com/docker-library/official-images/issues/19863)
- [Issue #20038](https://github.com/docker-library/official-images/issues/20038)
- [Issue #20642](https://github.com/docker-library/official-images/issues/20642)
- [Issue #22107](https://github.com/docker-library/official-images/issues/22107)
- [PR #10502](https://github.com/docker-library/official-images/pull/10502)
- [PR #10610](https://github.com/docker-library/official-images/pull/10610)
- [PR #10669](https://github.com/docker-library/official-images/pull/10669)
- [PR #16916](https://github.com/docker-library/official-images/pull/16916)
- [PR #17221](https://github.com/docker-library/official-images/pull/17221)
- [PR #17403](https://github.com/docker-library/official-images/pull/17403)
- [PR #18005](https://github.com/docker-library/official-images/pull/18005)
- [PR #19653](https://github.com/docker-library/official-images/pull/19653)
- [PR #19757](https://github.com/docker-library/official-images/pull/19757)
- [PR #22886](https://github.com/docker-library/official-images/pull/22886)
- [Launchpad bug 2111715 (Ubuntu RVA23)](https://bugs.launchpad.net/ubuntu/+source/ubuntu-release-upgrader/+bug/2111715)
- [Launchpad bug 2039333 (missing riscv64 Docker Hub images)](https://bugs.launchpad.net/bugs/2039333)
- [RISE RISC-V runners announcement](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog](https://riseproject.dev/blog)
- [PyPI lookup for docker-official-images (no package found)](https://pypi.org/pypi/docker-official-images/json)
