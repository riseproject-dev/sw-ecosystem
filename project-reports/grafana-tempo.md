---
title: Grafana Tempo
parent: Project Reports
color: yellow
dependencies:
  - name: Go
    relation: build-dependency
    criticality: critical
  - name: parquet-go/parquet-go
    relation: runtime-dependency
    criticality: critical
  - name: klauspost/compress
    relation: runtime-dependency
    criticality: critical
  - name: cespare/xxhash
    relation: runtime-dependency
    criticality: critical
  - name: bytedance/sonic
    relation: runtime-dependency
    criticality: optional
  - name: gRPC-Go
    relation: runtime-dependency
    criticality: critical
  - name: google.golang.org/protobuf
    relation: runtime-dependency
    criticality: critical
  - name: prometheus/client_golang
    relation: runtime-dependency
    criticality: critical
  - name: Prometheus
    relation: runtime-dependency
    criticality: optional
  - name: OpenTelemetry
    relation: runtime-dependency
    criticality: critical
  - name: redis/go-redis
    relation: runtime-dependency
    criticality: optional
  - name: etcd
    relation: runtime-dependency
    criticality: optional
  - name: minio-go
    relation: runtime-dependency
    criticality: optional
  - name: bits-and-blooms/bloom
    relation: runtime-dependency
    criticality: critical
---

{% include dependency-graph.html slug="dependencies" subset="grafana-tempo" %}

# Grafana Tempo

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** yellow (build-only-ci)<br/>
**Scope:** RISC-V (riscv64/linux) support status for Grafana Tempo<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Grafana Tempo ([repository](https://github.com/grafana/tempo), [homepage](https://grafana.com/oss/tempo/)) is a distributed tracing backend written in Go. The module is github.com/grafana/tempo/v3, with `go 1.27.4` in go.mod at HEAD 69ab1fae (2026-12-04, VERSION 3.2.0-dev). It has a vendor/ directory and no C dependencies. The repository ships four binaries: tempo, tempo-query, tempo-vulture and tempo-cli.

- License: AGPLv3 ([Tempo OSS page](https://grafana.com/oss/tempo/); the repo has LICENSING.md).
- Foundation: none. The homepage does not mention CNCF or any foundation and says Tempo "started at Grafana Labs". It is a single-vendor project led by Grafana Labs, which sells Grafana Cloud Traces and Enterprise Traces.
- Governance: GOVERNANCE.md defines team members (private mailing list, at least 3 months of contributions, supermajority vote) and maintainers listed in MAINTAINERS.md. Decisions are by consensus, with a majority vote if there is none. CODEOWNERS is `* @grafana/tempo`.
- Maintainers (MAINTAINERS.md, GitHub handles only): carles-grafana, electron0zero, ie-pham, javiermolinar, joe-elliott, knylander-grafana, mapno, mattdurham, mdisibio, ruslan-mikhailov, stoewer, yvrhdn, zalegrala, zhxiaogg. Affiliation per handle was not individually verified [NEEDS VERIFICATION].
- Contributors: the homepage cites 70+ contributors. Top committers in the last 3000 commits (bots excluded): Kim Nylander 264, Zach Leslie 197, Joe Elliott 181, Javi 180, Martin Disibio 151.
- RISE: Grafana Labs is not a [RISE member](https://riseproject.dev/members/) (20 members listed, Grafana not among them). No RISE blog post, riseproject-dev repository, wheel_builder entry or funded work on Tempo was found. Only the index and link list of the RISE blog were checked, not post bodies.
- Community stance on new ports: no stated policy. Maintainers merged a riscv64 CI build job (PR #6756) but declined release artifacts (PR #7201, see Section 12).

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2026-03-20 | Issue #6753 "Add riscv64 release binaries" opened by gounthar (Bruno Verachten). Reports Tempo builds and runs on a BananaPi F3 (SpacemiT K1) with no source changes | [issue 6753](https://github.com/grafana/tempo/issues/6753) |
| 2026-03-20 | PR #6756 "ci: add riscv64 cross-compilation build job" opened | [PR 6756](https://github.com/grafana/tempo/pull/6756) |
| 2026-03-25 | PR #6756 merged by mapno as commit 1abc778 | [commit 1abc778](https://github.com/grafana/tempo/commit/1abc7785335ed293646dee2035c0c37686d5f122) |
| 2026-05-20 | gounthar notes v2.10.5 and v3.0.0-rc.1 shipped no riscv64 assets. PR #7201 "add linux/riscv64 release artifacts" opened | [PR 7201](https://github.com/grafana/tempo/pull/7201) |
| 2026-07-20 | zalegrala (Grafana) says release burden without known users is a concern | [PR 7201](https://github.com/grafana/tempo/pull/7201) |
| 2026-07-27 | PR #7201 closed unmerged by its author | [PR 7201](https://github.com/grafana/tempo/pull/7201) |
| 2026-07-31 | gounthar notes v3.0.2 also shipped no riscv64 assets | [issue 6753](https://github.com/grafana/tempo/issues/6753) |
| 2026-10-17 | Issue #6753 closed as "not planned" by the github-actions stale bot | [issue 6753](https://github.com/grafana/tempo/issues/6753) |

Key contributor: Bruno Verachten (gounthar), an external contributor whose affiliation was not verified [NEEDS VERIFICATION]. He authored PR #6756 and PR #7201. He stated he does not run Tempo on riscv64 himself. No Grafana org member commented in the issue thread. Maintainer mapno reviewed and merged #6756.

Is it fully upstream? Partially. The CI build job is upstream. Release artifacts are not. The first riscv commit was found within the last 3000 commits only; older commits were not checked. The first release containing 1abc778 was not determined (`git tag --contains` was not run). Issue and PR thread details (dates, quotes) are not otherwise sourced beyond the linked pages [NEEDS VERIFICATION].

## 3. Upstream Support Tier

There is no formal tier policy. The repository has no PLATFORMS.md, SUPPORT.md or docs/platforms/, and the docs contain no riscv mention. Official release and Docker builds cover linux/amd64 and linux/arm64 only (Makefile `docker buildx build --platform linux/amd64,linux/arm64`).

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Build in CI | yes | yes (release and Docker) | cross-compile only, PR trigger only |
| Tests in CI | yes | yes [NEEDS VERIFICATION] | none |
| Release tarballs, deb, rpm (.goreleaser.yml) | yes | yes | no |
| Docker images | yes | yes | no |
| Architecture-specific Makefile settings | GOAMD64=v2 | GOARM64=v8.0 | none (default GORISCV64) |

The arm64 CI row was not individually read; arm64 release coverage comes from .goreleaser.yml and the Makefile.

## 4. Technical Architecture and RISC-V-Specific Subsystems

Tempo's own source contains no architecture-specific code. No `riscv64` or `riscv` appears in any filename or build tag outside vendor/. Arch-suffixed file counts outside vendor/ are 0 for amd64, arm64, riscv64, s390x and ppc64le. There is no JIT, SIMD dispatch or assembly in Tempo itself. No RVV intrinsics (`vfloat32m1_t`) or `rvv` references were found.

Vendored dependency code (counts by `_<arch>` filename suffix in vendor/, 49 riscv64 files versus 380 amd64 and 210 arm64):

| Component | amd64 | arm64 | riscv64 | Quality on riscv64 |
|---|---|---|---|---|
| Tempo application code | none | none | none | not needed |
| Go toolchain, CGO off | yes | yes | yes | scalar pure Go |
| golang.org/x/sys/unix, x/net, x/sys/cpu | yes | yes | yes | full (generated tables plus asm stubs) |
| x/crypto poly1305 | 93-line asm | yes | 158-line hand-written asm | full |
| ebitengine/purego | yes | yes | yes (8 files, fakecgo and syscall asm) | full |
| klauspost/cpuid/v2 | yes | yes | detect_riscv64.go (16 lines), riscv_isa.go | partial (feature detection only) |
| cespare/xxhash asm files | 1 | 1 | 0 | generic Go fallback |
| klauspost/compress asm files | 8 | 6 | 0 | generic Go fallback |
| golang/snappy asm files | 2 | 2 | 0 | generic Go fallback |
| parquet-go asm files | 35 | 12 | 0 | generic Go fallback (asm gated by `!purego` plus arch tag) |
| minio asm files | 4 | 1 | 0 | generic Go fallback |
| apache/arrow-go asm files | 8 | 2 | 0 | generic Go fallback |
| zeebo asm files | 3 | 1 | 0 | generic Go fallback |
| bits-and-blooms, segmentio | 0 | 0 | 0 | pure Go |
| bytedance/sonic | JIT/SIMD | not checked | none | falls back to encoding/json |

ISA extensions: none referenced (no RVV, Zba or Zbb). Whether any dependency has an RVV path was not checked; the "missing" ratings rest on file counts only. No TODO, FIXME or stub markers were found in the vendored riscv64 files. Hot paths (hashing, compression, Parquet bit-packing) run on scalar Go on riscv64.

## 5. Build System, Cross-Compilation, and Toolchain

Tempo is a pure Go project with no CMake, configure, GCC or Clang requirement. Build and packaging files checked and absent: BUILDING.md, CMakeLists.txt, cmake/, Dockerfile.riscv64. README.md has no build instructions. There is no QEMU or binfmt usage in the Makefile, .github or cmd.

Exact command (derived from [ci.yml](https://github.com/grafana/tempo/blob/main/.github/workflows/ci.yml) and the Makefile):

```
GOOS=linux GOARCH=riscv64 CGO_ENABLED=0 make tempo tempo-query tempo-vulture tempo-cli
```

The underlying command per binary is `CGO_ENABLED=0 go build -mod vendor -ldflags "..." -o ./bin/linux/tempo-riscv64 ./cmd/tempo`. The Makefile forces CGO_ENABLED=0 and adds GOAMD64=v2 only for amd64 and GOARM64=v8.0 only for arm64. make also needs git and ./tools/version-tag.sh.

Toolchain: Go 1.27.4 per go.mod; CI uses `go-version-file: 'go.mod'`, so that is the effective minimum. The PR #6756 commit message states Go has supported riscv64 since Go 1.14 [NEEDS VERIFICATION, single source]. Known build failures: none found. The commit message also states the binaries were built and run on native RISE riscv64 runners ([run in the author's fork](https://github.com/gounthar/tempo/actions/runs/23352243364)); no workflow in the upstream repository backs this (see Section 7).

The generic cmd/tempo/Dockerfile uses `ARG TARGETARCH` and `COPY bin/linux/tempo-${TARGETARCH}`. It would only work with TARGETARCH=riscv64 if the base images (alpine, distroless static-debian13) have riscv64 variants; this was not verified.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Builds from source | yes | yes | yes (cross-compile in CI) |
| Runs (upstream-tested) | yes | yes | not tested upstream; author reports native run on BananaPi F3 ([issue 6753](https://github.com/grafana/tempo/issues/6753)) [NEEDS VERIFICATION] |
| Official binaries | yes | yes | no |
| Official Docker images | yes | yes | no |
| Accelerated hashing, compression, Parquet | asm | asm | scalar Go |
| JSON codec (bytedance/sonic) | JIT/SIMD | not checked | encoding/json fallback |

Functional gaps: no functional gap in building was found. The binary cannot be obtained from upstream (Section 8).

Performance gaps: no benchmarks exist. No riscv64 benchmark data was found on GitHub. Not verified: benchmark data elsewhere on the web [NEEDS VERIFICATION]. The gap is structural: xxhash, klauspost/compress, snappy, parquet-go, minio and arrow-go have no riscv64 assembly, so they use the generic Go path.

Security hardening gaps: none found; not specifically searched. NaN and floating-point semantics: no matching grafana/tempo issues were found. Red Hat TRACING-3545 describes a Tempo Parquet crash on a non-Power architecture; the architecture was not confirmed and it is not evidence for riscv [NEEDS VERIFICATION].

## 7. CI/CD Infrastructure

A riscv64 CI job exists: `build-riscv64` in [.github/workflows/ci.yml](https://github.com/grafana/tempo/blob/main/.github/workflows/ci.yml), lines 301-327, read from a clone at HEAD 69ab1fae.

- Runner: ubuntu-24.04 (GitHub-hosted x86_64). No riscv64 runner, no RISE runner, no QEMU.
- Env: GOARCH=riscv64, GOOS=linux, CGO_ENABLED="0".
- Steps: checkout, setup-go from go.mod, then `make tempo`, `make tempo-query`, `make tempo-vulture`, `make tempo-cli`.
- No test step, so binaries are never executed. It does not run check-configs, which the amd64 build job does.
- Trigger: the CI workflow runs on `pull_request` only (paths-ignore commented out, so every PR). No push, schedule, workflow_dispatch or tag trigger, so it does not run on main or at release time. Whether build-riscv64 is a required check was not verified.
- A grep of all of .github/workflows/ (20 files), .goreleaser.yml, Makefile and Dockerfiles for riscv, risc-v, qemu and binfmt found only the three lines in ci.yml.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Runner | ubuntu-24.04 | native arm runner via docker.yml matrix [NEEDS VERIFICATION] | ubuntu-24.04 (x86 cross-compile) |
| Tests | yes | not verified | none |
| Release workflow | yes | yes | none |
| RISE runners | no | no | no (suggested in issue 6753 only) |

## 8. Distribution and Release Status

- Upstream binaries: none. .goreleaser.yml builds goarch amd64 and arm64 only (arm64 ignored on windows). docker.yml uses `--platform linux/${{ matrix.runner_arch.arch }}`. Makefile docker-buildx covers linux/amd64 and linux/arm64.
- GitHub releases: latest tag v3.1.1 (12 assets). Data not available: the asset filenames, so the absence of riscv64 assets is UNVERIFIED by filename. Earlier releases v2.10.5, v3.0.0-rc.1 and v3.0.2 were reported by gounthar to have no riscv64 assets ([issue 6753](https://github.com/grafana/tempo/issues/6753)).
- Alpine Linux edge/testing (community): [tempo 2.8.1-r1](https://pkgs.alpinelinux.org/package/edge/testing/riscv64/tempo) and [tempo-cli 2.10.0-r0](https://pkgs.alpinelinux.org/package/edge/testing/riscv64/tempo-cli), maintained by Guy Godfroy [NEEDS VERIFICATION]. Not verified: current state of these pages. The versions are behind upstream v3.1.1.
- PyPI: no grafana-tempo package found, so no wheels. Expected for a Go project.
- Ubuntu 26.04 (resolute): no package for "grafana-tempo" or "Grafana Tempo" seen [NEEDS VERIFICATION].
- Arch Linux RISC-V: not known to be listed. Not verified: package search [NEEDS VERIFICATION].
- Docker: [Docker Hardened Images](https://hub.docker.com/hardened-images/catalog/dhi/tempo) lists amd64 and arm64 only. The [Enterprise Traces downloads page](https://grafana.com/docs/enterprise-traces/v2.8.x/downloads/) lists Linux AMD64 only. Docker Hub riscv64 manifests were not checked.
- Data not available: Ubuntu and PyPI packaging data for the dependencies.

What a user must do: build from source with the Section 5 command, or install the Alpine community package.

## 9. Dependencies

All riscv64 test and release columns are "not verified" unless noted; no packaging data backs any row. Versions are from go.mod.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community and notes |
|---|---|---|---|---|---|
| Go | build-dependency, critical | yes, first-class target; go.mod requires 1.27.4 | not verified | not verified | Go toolchain handles cross-compile in CI |
| parquet-go/parquet-go | runtime-dependency, critical | yes, generic Go (v0.32.1) | not verified | not verified | Core to vParquet blocks. 35 amd64 and 12 arm64 asm files, none for riscv64. No project report exists; needs a dedicated one |
| klauspost/compress | runtime-dependency, critical | yes, generic Go (v1.20.4) | not verified | not verified | 8 amd64 and 6 arm64 asm files, none riscv64. No report. Ubuntu status unknown |
| cespare/xxhash | runtime-dependency, critical | yes, generic Go (v2.3.0) | not verified | not verified | No riscv64 asm. projects.yml has a `cespare/xxhash` entry without a report. [xxhash report](xxhash.md) covers the C library (blue), a different project |
| bytedance/sonic | runtime-dependency, optional | falls back to encoding/json (v1.15.5) | upstream CI PR #959 still open | n/a | See [bytedance-sonic report](bytedance-sonic.md) (orange): only GC fix PR #998 merged; no native riscv64 code |
| gRPC-Go | runtime-dependency, critical | yes (v1.85.0) | not verified | not verified | See [grpc-go report](grpc-go.md) (green). Ubuntu resolute has golang-google-grpc-dev (arch all) |
| google.golang.org/protobuf | runtime-dependency, critical | yes, pure Go (v1.36.12) | not verified | not verified | In projects.yml without a report. Ubuntu status unknown |
| prometheus/client_golang | runtime-dependency, critical | yes (v1.25.0) | not verified | not verified | See [prometheus-client_golang report](prometheus-client_golang.md) (green). Ubuntu resolute has the -dev package (arch all) |
| Prometheus | runtime-dependency, optional | yes (prometheus/prometheus v0.316.0) | not verified | not verified | See [prometheus report](prometheus.md) |
| OpenTelemetry | runtime-dependency, critical | yes, pure Go (collector v1.71.0 / v0.165.0, otel v1.47.0) | not verified | not verified | See [opentelemetry report](opentelemetry.md) |
| redis/go-redis | runtime-dependency, optional | yes, pure Go (v9.24.1) | not verified | not verified | In projects.yml without a report |
| etcd | runtime-dependency, optional | yes (go.etcd.io/etcd/api/v3 v3.7.3, API types only) | not verified | not verified | See [etcd report](etcd.md) |
| minio-go | runtime-dependency, optional | yes (v7.4.1) | not verified | not verified | Plus minio/md5-simd and minio/crc64nvme with pure-Go fallbacks. Not in projects.yml as minio-go. Ubuntu resolute has golang-github-minio-minio-go-dev (arch all) |
| bits-and-blooms/bloom | runtime-dependency, critical | yes, pure Go (v3.7.1) | not verified | not verified | No asm on any architecture. Not in projects.yml |

Indirect dependencies found:

| Name | Notes |
|---|---|
| klauspost/cpuid/v2 v2.4.0 | Vendored detect_riscv64.go, os_linux_riscv64.go, riscv_isa.go: native riscv64 detection. No report |
| klauspost/crc32 v1.3.0 | No riscv64 files; generic fallback |
| golang/snappy v1.0.0 | Pure-Go fallback on riscv64. The [snappy report](snappy.md) covers the C++ project, a different one |
| andybalholm/brotli v1.3.0 | Pure Go. The [brotli report](brotli.md) covers the C library |
| ebitengine/purego v0.11.2 | Native riscv64 support (sys_riscv64.s, struct_riscv64.go, zcallback_riscv64.s) |
| apache/arrow-go/v18 v18.7.0 | No riscv64 files in vendor |
| apache/thrift v0.25.0 | Pure Go (Jaeger receiver) |
| edsrzf/mmap-go, axiomhq/hyperloglog, segmentio/fasthash, dgryski/go-metro, kamstrup/intmap, twmb/franz-go | Pure Go, no riscv64 asm |

Blocking issues: none found for the cross-compile. The riscv64 issue status of dependencies was not searched. SIMD, crypto and numerics deep-dive: see Section 4. The sonic fallback to encoding/json is the only dependency with a JIT concern.

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#6753](https://github.com/grafana/tempo/issues/6753) | Add riscv64 release binaries | closed, not planned (2026-10-17, stale bot) | feature request | No Grafana member replied in thread |
| [#6756](https://github.com/grafana/tempo/pull/6756) | ci: add riscv64 cross-compilation build job | merged 2026-03-25 | n/a | CI build only |
| [#7201](https://github.com/grafana/tempo/pull/7201) | enhancement: add linux/riscv64 release artifacts | closed unmerged 2026-07-27 | n/a | See Section 12 |

Correctness bugs: none found. No grafana/tempo issues matching "riscv64 performance", "riscv64 bug" (open) or "riscv nan floating" were found. Four other PRs mention "riscv64" (#7745, #7644, #7641, #5896), all dependency bumps. Not verified: the reason for the match [NEEDS VERIFICATION]. Related request: [grafana/loki#21217](https://github.com/grafana/loki/issues/21217) asks for riscv64 release binaries.

## 12. Objections and Upstream Blockers

- Stated objection (zalegrala, Grafana, [PR 7201](https://github.com/grafana/tempo/pull/7201), 2026-07-20): release binaries add CI and release burden without demonstrated user demand. A release could be added later if needed. He suggested gathering interested users in the community Slack and keeping only make targets (none exist to keep, per gounthar, since #6756 already landed the build side).
- Earlier question (2026-05-20): whether Tempo runs on this architecture, plus Docker images and system packages need consideration. He also questioned the org-level runner app requirement for RISE runners.
- Technical blockers: none identified for the binaries. The Docker manifest change was left out of #7201 pending maintainer input, and base image riscv64 availability is unverified.
- Organizational blockers: single-vendor project, no demonstrated users, no Grafana RISE membership, one external contributor who does not use Tempo on riscv64, and the author declined to recruit users.
- Acceptance probability: not stated by upstream. Maintainers did not refuse outright. This is an assessment from the thread, not a quoted figure: low for release artifacts until user demand is shown; a native-runner test job has not been proposed upstream.

## 13. Readiness Assessment

- **Color:** yellow (build-only-ci)
- **Release provider:** distro

Justification: Tempo is compiled Go. Upstream CI has a riscv64 job, [build-riscv64 in ci.yml](https://github.com/grafana/tempo/blob/main/.github/workflows/ci.yml), added by [PR #6756](https://github.com/grafana/tempo/pull/6756) (merged 2026-03-25). It only cross-compiles four binaries on x86 ubuntu-24.04 with GOARCH=riscv64 and CGO_ENABLED=0, has no test step, no QEMU or native runner, and runs on pull requests only, so by the CI evidence rule this is yellow. Upstream publishes no riscv64 release (.goreleaser.yml, docker.yml and the Makefile cover amd64 and arm64 only). The only riscv64 binaries are Alpine edge/testing community packages ([tempo 2.8.1-r1](https://pkgs.alpinelinux.org/package/edge/testing/riscv64/tempo)), so the release is provided by the distro. Patch status and the Alpine packages were not re-verified. Tempo is not an optimization-purpose project. Confidence is medium-high: the v3.1.1 asset filenames are not available, PR #7201 and issue #6753 details are not otherwise sourced [NEEDS VERIFICATION], and no packaging data was available.

Pending work that could change the grade: [PR #7201](https://github.com/grafana/tempo/pull/7201) (add linux/riscv64 to .goreleaser.yml) was closed unmerged on 2026-07-27, and [issue #6753](https://github.com/grafana/tempo/issues/6753) was closed as not planned on 2026-10-17. Release binaries or a native-runner test job would move the grade toward blue or green. Grafana Labs is not a RISE member, and no RISE work on Tempo was found. Issue #6753 only suggests RISE runners.

## 14. Investment Analysis

RISE check: no RISE-funded or RISE-authored work on Tempo was found (blog index, riseproject-dev repositories, wheel_builder). No work item below overlaps existing RISE work. Effort figures are estimates by the author, not sourced from upstream.

### 14.1 Functional Enablement

The build already works. Remaining work: run the upstream test suite on native riscv64 hardware to establish correctness (no riscv64 test results exist), and confirm Docker base image availability (alpine, distroless static-debian13) for riscv64.

### 14.2 Performance Optimization

No benchmark exists, so the gain is unquantified. Candidates are riscv64 (RVV) paths in the dependencies without assembly: parquet-go, klauspost/compress, xxhash, snappy, and minio hashing. These are separate upstream projects and would need their own maintainers' acceptance. Benchmark first to justify any work.

### 14.3 CI/CD Infrastructure

Add a native riscv64 test job, for example on a RISE runner (label ubuntu-24.04-riscv, per issue 6753), and trigger the build on push to main. This needs Grafana to accept the runner app requirement, which zalegrala questioned. Release artifacts need the .goreleaser.yml change from PR #7201 (small diff) and a Docker manifest decision.

### 14.4 Ecosystem Enablement

Not applicable beyond dependencies. Dependencies lacking project reports (parquet-go, klauspost/compress, go-redis, protobuf, cespare/xxhash, minio-go) could be assessed.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Run Tempo unit and integration tests on native riscv64 and triage failures | 2-4 | RISE / chip vendor | High |
| Functional | Verify riscv64 Docker base images and multi-arch manifest | 1 | RISE / chip vendor | Medium |
| Performance | Benchmark vParquet encode/decode and compression on riscv64 vs arm64 | 2 | Chip vendor | Medium |
| Performance | RVV paths for parquet-go, klauspost/compress, xxhash (upstream to each project) | 8-16 | Chip vendor | Low until benchmarks justify |
| CI/CD | Native riscv64 test job (RISE runner) upstream in Tempo | 1-2 | RISE | High |
| CI/CD | Re-propose .goreleaser.yml riscv64 once user demand is shown (community Slack) | 1 | Community / vendor | Medium |
| Ecosystem | Write reports for unreported Go dependencies | 2 | RISE | Low |

## 15. References

- [grafana/tempo repository](https://github.com/grafana/tempo)
- [Grafana Tempo OSS page](https://grafana.com/oss/tempo/)
- [Issue #6753: Add riscv64 release binaries](https://github.com/grafana/tempo/issues/6753)
- [PR #6756: ci: add riscv64 cross-compilation build job](https://github.com/grafana/tempo/pull/6756)
- [Commit 1abc778 (merge of #6756)](https://github.com/grafana/tempo/commit/1abc7785335ed293646dee2035c0c37686d5f122)
- [PR #7201: add linux/riscv64 release artifacts](https://github.com/grafana/tempo/pull/7201)
- [PR #7745](https://github.com/grafana/tempo/pull/7745), [PR #7644](https://github.com/grafana/tempo/pull/7644), [PR #7641](https://github.com/grafana/tempo/pull/7641), [PR #5896](https://github.com/grafana/tempo/pull/5896) (unrelated dependency bumps mentioning riscv64)
- [ci.yml (build-riscv64 job, lines 301-327)](https://github.com/grafana/tempo/blob/main/.github/workflows/ci.yml)
- [Author's fork run on RISE runners](https://github.com/gounthar/tempo/actions/runs/23352243364)
- [Alpine edge/testing riscv64 tempo](https://pkgs.alpinelinux.org/package/edge/testing/riscv64/tempo)
- [Alpine edge/testing riscv64 tempo-cli](https://pkgs.alpinelinux.org/package/edge/testing/riscv64/tempo-cli)
- [Docker Hardened Images: Tempo](https://hub.docker.com/hardened-images/catalog/dhi/tempo)
- [Grafana Enterprise Traces downloads](https://grafana.com/docs/enterprise-traces/v2.8.x/downloads/)
- [grafana/loki#21217: riscv64 release binaries request](https://github.com/grafana/loki/issues/21217)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog](https://riseproject.dev/blog)
- [RISE RISC-V runners announcement](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/)
- Local clone of grafana/tempo at HEAD 69ab1fae75aa312e4d69142e571ffa9256b532af (2026-12-04): go.mod, Makefile, .goreleaser.yml, .github/workflows/, cmd/tempo/Dockerfile, vendor/
