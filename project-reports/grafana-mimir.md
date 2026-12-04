---
title: Grafana Mimir
parent: Project Reports
color: orange
dependencies:
  - name: Go
    relation: build-dependency
    criticality: critical
  - name: golang.org/x/sys
    relation: runtime-dependency
    criticality: critical
  - name: golang.org/x/crypto
    relation: runtime-dependency
    criticality: critical
  - name: gRPC-Go
    relation: runtime-dependency
    criticality: critical
  - name: google.golang.org/protobuf
    relation: runtime-dependency
    criticality: critical
  - name: Prometheus
    relation: runtime-dependency
    criticality: critical
  - name: prometheus/client_golang
    relation: runtime-dependency
    criticality: critical
  - name: klauspost/compress
    relation: runtime-dependency
    criticality: critical
  - name: golang/snappy
    relation: runtime-dependency
    criticality: optional
  - name: pierrec/lz4
    relation: runtime-dependency
    criticality: optional
  - name: cespare/xxhash
    relation: runtime-dependency
    criticality: critical
  - name: edsrzf/mmap-go
    relation: runtime-dependency
    criticality: optional
  - name: bbolt
    relation: runtime-dependency
    criticality: optional
  - name: OpenTelemetry
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="grafana-mimir" %}

# Grafana Mimir

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for Grafana Mimir<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Grafana Mimir is a horizontally scalable, long-term metrics store for Prometheus-compatible data, written in Go. The repository at [grafana/mimir](https://github.com/grafana/mimir) was inspected at HEAD dated 2026-12-04 (VERSION file 3.2.7; go.mod declares go 1.27.3). Binaries are built with CGO_ENABLED=0 (Makefile lines ~288 and 293), and the project has no C, C++ or CMake build. The homepage is [grafana.com/oss/mimir](https://grafana.com/oss/mimir/).

Governance: the license is AGPLv3 (homepage; LICENSING.md was not read for exceptions). No foundation is involved. GOVERNANCE.md defines a self-run team model: membership requires at least 3 months of ongoing contributions proposed by an existing member, and removal is by supermajority vote. MAINTAINERS.md lists 37 default maintainers, all Grafana Labs. Recent commits (last 30 on main) are almost all Grafana Labs staff or bots (zenador 4, renovate-sh-app 4, Andrew Hall 4, mimir-vendoring 3, David Grant 3). This is a recent-commit sample, not an all-time ranking.

Grafana is not a RISE member. The [RISE members page](https://riseproject.dev/members/) lists 8 Premier and 12 General members, and Grafana is not among them.

Community stance on new ports: no stated policy. No riscv64 issue or port PR exists in grafana/mimir, so the stance is unknown. Whether a new architecture is accepted would depend on Grafana maintainers' interest [NEEDS VERIFICATION].

## 2. Port History and Upstreaming Timeline

No riscv64 port history exists upstream.

| Date | Event | Source |
|---|---|---|
| n/a | No first riscv commit: case-insensitive grep for "riscv" and "risc-v" outside vendor/ returns zero files | Local shallow clone at b89be06257f4d7f6348c1d2fc5444ed04bf12d7f (2026-12-04), re-checked at b1860ec2377c62bdd150081b7cde9c1119008b58 |
| n/a | No riscv64 issues: searches "riscv", "riscv64", "risc-v" with is:issue return 0 results | [grafana/mimir issues](https://github.com/grafana/mimir/issues) |
| 2025-09-08 to 2026-11-19 | 12 PR search hits are Renovate dependency bumps (gopsutil, delve, helm, skopeo, otel collector, x/net, x/mod) quoting upstream changelogs that mention riscv64. None concerns Mimir's own port | [PR 13970](https://github.com/grafana/mimir/pull/13970), [PR 17414](https://github.com/grafana/mimir/pull/17414), [PR 12648](https://github.com/grafana/mimir/pull/12648) and others in Section 11 |
| 2026-05-15 | Alpine v3.23 community riscv64 package mimir 3.0.0-r6 built (maintainer Guy Godfroy) | [Alpine package page](https://pkgs.alpinelinux.org/package/v3.23/community/riscv64/mimir) |

Key contributors with riscv64 work: none. Fully upstream: not applicable, as there is no port. The only riscv64 build is downstream (Alpine).

## 3. Upstream Support Tier

No formal tier policy exists. No PLATFORMS.md, SUPPORT.md or docs/platforms was found in the clone. Evidence of the actual tiers:

- Makefile line 175-176: `DIST_OSES ?= linux darwin windows freebsd`, `DIST_ARCHES ?= amd64 arm64`.
- Makefile lines 140-150 build multiarch images with `--platform linux/amd64,linux/arm64`; [push-mimir-build-image.yml](https://github.com/grafana/mimir/blob/main/.github/workflows/push-mimir-build-image.yml) uses `platforms: linux/arm64,linux/amd64`.
- All 23 jobs in [test-build-deploy.yml](https://github.com/grafana/mimir/blob/main/.github/workflows/test-build-deploy.yml) use `runs-on: ubuntu-x64`.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Release binaries (dist matrix) | Yes | Yes | No |
| Container image platform | Yes | Yes | No |
| CI build | Yes | Yes (cross build via dist matrix) | No |
| CI test execution | Yes (x86 runners) | Not evidenced on arm64 runners [NEEDS VERIFICATION] | No |
| Documented in repo | Yes | Yes | No |

## 4. Technical Architecture and RISC-V-Specific Subsystems

Mimir first-party code is portable pure Go. The clone has no *_amd64.*, *_arm64.* or *_riscv64.* files and no .s assembly files outside vendor/. There are no RVV intrinsics, JIT backends or SIMD dispatch. First-party mentions of GOARCH are in pkg/util/version/info.go and pkg/usagestats/report.go, which only report the architecture. Searching the repo for "riscv", "riscv64", "rvv" and "vfloat32m1_t" finds 0 results each.

Architecture-specific code exists only in vendor/ (counts from a vendored-file survey, files matching *_ARCH.* or *_ARCH_*):

| Arch | Go and asm files | .s assembly files |
|---|---|---|
| amd64 | 153 | 50 |
| arm64 | 120 | 32 |
| riscv64 | 50 | 11 |

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Mimir core | portable Go | portable Go | portable Go (scalar), compiles through the Go toolchain |
| klauspost/compress (zstd, s2, huff0), golang/snappy, pierrec/lz4, xxhash, xxh3, crc32, crc64nvme, md5-simd, arrow bitutil, blake2b, argon2, chacha20 | hand-tuned assembly | hand-tuned assembly | generic Go fallback (functional, slower) |
| poly1305 (x/crypto) | assembly | assembly | assembly (sum_riscv64.s) |
| x/sys/unix, x/sys/cpu, x/net sockets | yes | yes | yes (syscall tables, cpu_linux_riscv64.go hwprobe detection, assembly stubs) |
| ebitengine/purego, fakecgo | yes | yes | partial (assembly present, FFI shim, not a compute path) |

The 11 riscv64 assembly files are all plumbing (x/sys/unix 3, x/sys/cpu 1, poly1305 1, purego 3, fakecgo 4 per the survey, which sums beyond 11 as reported; treat the exact split as [NEEDS VERIFICATION]). None is a compute kernel. No ISA extensions beyond what the Go toolchain targets were identified.

## 5. Build System, Cross-Compilation, and Toolchain

No upstream-documented riscv64 build command exists. README.md has no build instructions; the only build document is docs/internal/contributing/README.md ("Building Grafana Mimir"), which has no architecture content. BUILDING.md, INSTALL, docs/building.md, CMakeLists.txt, Dockerfile.riscv64 and toolchain files do not exist.

Build entry point is the top-level Makefile. Real builds use:

`CGO_ENABLED=0 GOOS=$(GOOS) GOARCH=$(GOARCH) GOARM64=$(GOARM64) GOAMD64=$(GOAMD64) go build $(GO_FLAGS) -o "$@$(BINARY_SUFFIX)" ./$(@D)`

GOOS and GOARCH default to `go env`. GOARM64 (v8.1) and GOAMD64 (v3) are irrelevant on riscv64. Commands inferred from the Makefile, not run and not confirmed by upstream:

- `make BUILD_IN_CONTAINER=false GOOS=linux GOARCH=riscv64 cmd/mimir/mimir`
- `CGO_ENABLED=0 GOOS=linux GOARCH=riscv64 go build -o mimir ./cmd/mimir`

The `dist` target iterates DIST_ARCHES, so `make dist GOARCH=riscv64` would not build riscv64 unless DIST_ARCHES is overridden (unconfirmed).

Toolchain: go 1.27.3 in go.mod; mimir-build-image/Dockerfile uses golang:1.27.3-trixie. No C compiler is needed for the normal build. The `-race` build uses CGO_ENABLED=1; its riscv64 support was not verified. The build image supports only amd64 and arm64 (the Rustanka download step errors with "Unsupported Rustanka architecture" otherwise). QEMU: docker/setup-qemu-action v4.4.0 is used in [test-build-deploy.yml](https://github.com/grafana/mimir/blob/main/.github/workflows/test-build-deploy.yml) (line 676) and .github/actions/build-image/action.yml for the multiarch and race images; riscv64 is not requested. No source build failures on riscv64 were found, and none was attempted.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Official binaries | Yes | Yes | No |
| Official container images | Yes | Yes | No |
| Core server (pure Go) | Yes | Yes | Builds from source plausible, untested upstream |
| Compression and hashing speed | assembly | assembly | generic Go fallbacks |
| Race detector build | Yes | Yes | Not verified |

Functional gaps: no riscv64 release artifact or image. Performance gaps: compression (zstd, s2, snappy, lz4), hashing (xxhash, xxh3, crc32) and bitutil paths use pure-Go fallbacks on riscv64, so they are slower than the amd64/arm64 assembly paths. No benchmark figures exist: Data not available: issue searches ("riscv64 performance", "riscv nan floating") in grafana/mimir return 0 results, and no riscv64 benchmarks were found [NEEDS VERIFICATION]. Security hardening gaps: none identified; this was not specifically searched. NaN / floating-point semantics issues: Data not available: no issue found in grafana/mimir (search "riscv nan floating" returned 0 results).

## 7. CI/CD Infrastructure

No riscv64 CI exists. Verified by reading the repo at b1860ec2377c62bdd150081b7cde9c1119008b58 and b89be06257f4d7f6348c1d2fc5444ed04bf12d7f:

- All 19 files in .github/workflows/ contain no "riscv" string. Nothing exists for .gitlab-ci.yml, Jenkinsfile, .cirrus.yml, .circleci, .drone* or buildkite.
- [test-build-deploy.yml](https://github.com/grafana/mimir/blob/main/.github/workflows/test-build-deploy.yml) (name "ci") triggers on push to main, branches r[0-9]+, tags mimir-[0-9]+.[0-9]+.[0-9]+**, and pull_request. It has no workflow_dispatch.
- Job `build-dist (os, arch)` (around line 563) takes its matrix from `make print-supported-os-arch` and runs `make BUILD_IN_CONTAINER=false dist GOOS=... GOARCH=...`.
- No RISE runner (such as an ubuntu-24.04-riscv label) is used. No "riscv" string appears in any grafana/mimir workflow.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Runner | ubuntu-x64 | cross-built on x86 | none |
| Build in CI | Yes | Yes | No |
| Tests in CI | Yes | Not evidenced [NEEDS VERIFICATION] | No |
| QEMU | n/a | Used for multiarch images | Not used |

## 8. Distribution and Release Status

- Upstream GitHub releases: the [releases page](https://github.com/grafana/mimir/releases) lists 3.2.7 (30 Nov, 87 assets), 3.2.6, 3.1.11, 3.2.5, 3.1.10. Only 13 of the 87 assets of 3.2.7 were visible, none with riscv; Not verified: the remaining 74 assets and all assets of the other releases. "No riscv64 assets" is therefore unverified directly, and is inferred from DIST_ARCHES being amd64 arm64.
- Upstream download page ([GEM download](https://grafana.com/docs/enterprise-metrics/latest/get-started/download/)) appeared to list only Linux amd64 (snippet only) [NEEDS VERIFICATION].
- PyPI: no package named grafana-mimir (pypi.org/pypi/grafana-mimir/json and pypi.org/simple/grafana-mimir/ do not exist). The RISE wheel builder index does not list it either.
- Ubuntu 26.04 (resolute): the packages.ubuntu.com search for "Grafana Mimir" shows no results; not confirmed by a second check. Treat as not packaged [NEEDS VERIFICATION].
- Arch Linux RISC-V: inconclusive, the site has no search endpoint.
- Alpine Linux: [mimir 3.0.0-r6 in v3.23 community for riscv64](https://pkgs.alpinelinux.org/package/v3.23/community/riscv64/mimir), built 2026-05-15, AGPL-3.0-or-later; [build log](https://build.alpinelinux.org/buildlogs/build-3-23-riscv64/community/mimir/mimir-3.0.0-r6.log). Alpine also packages s390x, ppc64le, x86_64. Note that 3.0.0 is older than the current upstream 3.2.7.

To get a working binary: install the Alpine v3.23 package on an Alpine riscv64 system, or cross-build from source with the Go toolchain (`GOOS=linux GOARCH=riscv64 CGO_ENABLED=0 go build ./cmd/mimir`, not confirmed by upstream). Container images for riscv64 do not exist upstream; the runtime Dockerfile (cmd/mimir/Dockerfile, distroless static base) is arch-agnostic and copies a prebuilt binary, so a self-built image would need a riscv64-capable base.

## 9. Dependencies

Mimir has no native (non-Go) critical dependency in go.mod. The riscv64 risk lies in the Go toolchain and Go libraries with architecture-specific assembly. Statuses marked "per report" come from existing project reports in this repository and are single-source [NEEDS VERIFICATION]. Ubuntu/Arch availability checks were not completed, so "not verified" means no check was performed, not a negative result.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| Go | build-dependency, critical (go 1.27.3) | green per report | green per report | green per report | See project-reports/go.md |
| golang.org/x/sys | runtime-dependency, critical (v0.50.0 indirect in clone) | green per report; riscv64 cpu and unix files vendored | green per report | green per report | See project-reports/golang-org-x-sys.md |
| golang.org/x/crypto | runtime-dependency, critical (v0.59.0) | orange per report; poly1305 riscv64 assembly present in vendor | see report | see report | Graded orange; see project-reports/golang-org-x-crypto.md |
| gRPC-Go | runtime-dependency, critical (v1.85.0) | green per report | green per report | green per report | See project-reports/grpc-go.md |
| google.golang.org/protobuf | runtime-dependency, critical (v1.36.12) | pure Go, not verified | not verified | not verified | No report exists; also github.com/golang/protobuf v1.5.4 and gogo/protobuf v1.3.2; 0 riscv64 issues in gogo/protobuf |
| Prometheus | runtime-dependency, critical (github.com/prometheus/prometheus) | yellow per report | see report | see report | See project-reports/prometheus.md; riscv64 issues not searched |
| prometheus/client_golang | runtime-dependency, critical (v1.25.0) | green per report | green per report | green per report | See project-reports/prometheus-client_golang.md |
| klauspost/compress | runtime-dependency, critical (v1.20.5) | not verified; expected generic fallback | not verified | not verified | 0 riscv64 issues; no report |
| golang/snappy | runtime-dependency, optional (v1.0.0) | not verified; expected generic fallback | not verified | not verified | 0 riscv64 issues; no report; distinct from the C++ snappy project |
| pierrec/lz4 | runtime-dependency, optional (v4.1.34) | not verified; expected generic fallback | not verified | not verified | 0 riscv64 issues; no report; distinct from the C lz4 project |
| cespare/xxhash | runtime-dependency, critical (v2.3.0) | not verified; expected purego fallback | not verified | not verified | 0 riscv64 issues; existing xxhash.md may cover the C project, verify |
| edsrzf/mmap-go | runtime-dependency, optional (v1.2.1 pseudo-version) | not verified | not verified | not verified | 0 riscv64 issues; no report |
| bbolt | runtime-dependency, optional (go.etcd.io/bbolt v1.5.0) | not verified | not verified | not verified | Only hit is closed [bbolt#160](https://github.com/etcd-io/bbolt/issues/160), "build break with go 1.10", unrelated to riscv64 |
| OpenTelemetry | runtime-dependency, optional (go.opentelemetry.io/otel v1.47.0) | yellow per report | see report | see report | See project-reports/opentelemetry.md |

Additional indirect or related dependencies from go.mod (all not verified on riscv64): json-iterator/go v1.1.12, bits-and-blooms/bitset v1.24.6, goccy/go-json v0.10.6, minio/minio-go/v7 v7.2.1 (transitively minio/sha256-simd and md5-simd), aws-sdk-go-v2, azure-sdk-for-go, cloud.google.com/go/storage, grafana/dskit, gomemcache. Issue searches for "riscv64" in klauspost/compress, golang/snappy, pierrec/lz4, cespare/xxhash, edsrzf/mmap-go, bits-and-blooms/bitset, json-iterator/go, gogo/protobuf and minio/minio-go find 0 issues; zero hits do not mean riscv64 is tested.

Deep dive on hot-path assembly libraries: the amd64 and arm64 assembly in klauspost/compress, golang/snappy, xxhash, xxh3, crc32 and lz4 has pure-Go fallbacks on riscv64, so the dependencies are functionally complete but unoptimized. Ubuntu 26.04 riscv64 availability of the golang-*-dev source packages was not verified.

## 11. Known Bugs and Active Issues

No riscv64 bug or issue exists in grafana/mimir: issue searches for "riscv", "riscv64", "risc-v", "riscv64 performance", "riscv64 bug is:open" and "riscv nan floating" all returned 0 results. The 12 PR hits are dependency bumps, none a riscv64 fix:

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#13970](https://github.com/grafana/mimir/pull/13970) | gopsutil/v4 to v4.26.1 | merged 2026-02-17 | n/a | Matched "riscv" via gopsutil release notes; merge commit 0f9cf35b423e700a9dd5c95df4279dd0dc725800 |
| [#17414](https://github.com/grafana/mimir/pull/17414) | dlv v1.27.2 | open | n/a | Delve notes on riscv64 build |
| [#15139](https://github.com/grafana/mimir/pull/15139) | dlv v1.26.2 | merged 2026-04-24 | n/a | Delve note on riscv64 setSP |
| [#14590](https://github.com/grafana/mimir/pull/14590) | dlv v1.26.1 | merged 2026-03-07 | n/a | Delve note "downgrade riscv64" |
| [#14357](https://github.com/grafana/mimir/pull/14357) | dlv v1.26.0 | merged 2026-02-13 | n/a | Delve riscv64 teamcity notes |
| [#17207](https://github.com/grafana/mimir/pull/17207) | helm v4.3.1 | open | n/a | Release table lists riscv64 binaries |
| [#15470](https://github.com/grafana/mimir/pull/15470) | helm v3.20.2 [security] | merged 2026-05-28 | n/a | Same table |
| [#17183](https://github.com/grafana/mimir/pull/17183) | skopeo v1.25.2 | open | n/a | Skopeo note on riscv64 local-cross target |
| [#12648](https://github.com/grafana/mimir/pull/12648) | otel collector contrib v0.134.1 | merged 2025-09-08 | n/a | Note "Tier 3 support for riscv64" |
| [#17066](https://github.com/grafana/mimir/pull/17066), [#17065](https://github.com/grafana/mimir/pull/17065), [#16377](https://github.com/grafana/mimir/pull/16377) | x/net v0.62.0 and x/mod v0.40.0 security bumps | merged 2026-10-28 / 2026-08-14 | n/a | Bodies contain no riscv text |

Data not available: the first release containing each merged PR was not determined. Correctness bugs: none found. A related third-party signal: grafana/loki issue 21217 says Loki builds from source on riscv64 but distro packages are scarce [NEEDS VERIFICATION].

## 12. Objections and Upstream Blockers

Stated objections: none found; no riscv64 issue or discussion exists. Technical blockers: none identified in first-party code. The build image supports only amd64 and arm64, and the dist and image tooling hardcode those two arches. The race build on riscv64 was not examined. Organizational blockers: development is Grafana Labs driven with a cloud-focused team; no riscv64 demand has been recorded upstream. Acceptance probability: Data not available: no upstream discussion or maintainer statement was found, so no estimate is supported.

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** distro

Justification: Mimir ships compiled Go binaries, so Step 0 does not apply. Upstream has no riscv64 CI, release artifact or image: the [Makefile](https://github.com/grafana/mimir/blob/main/Makefile) sets DIST_ARCHES to amd64 arm64, all CI runs on x86 runners, and a grep of the clone found no "riscv" outside vendor/. The only riscv64 build is the [Alpine v3.23 community package](https://pkgs.alpinelinux.org/package/v3.23/community/riscv64/mimir) (mimir 3.0.0-r6). The release provider is Alpine Linux, not upstream. Its riscv64 patch status was not checked, so the distribution floor gives orange (downstream-only) rather than yellow. No prior report existed for Mimir, so the grade rests on the primary sources cited (as of 2026-12-04).

Pending work that could change the grade: none found. There is no riscv64 issue, tracking issue or port PR in grafana/mimir; the 12 PR hits are Renovate dependency bumps. There is no RISE involvement (no RISE blog post, riseproject-dev repository or issue for Mimir; the RISE wheel builder does not list it), and Grafana is not a RISE member. Gaps: the GitHub release asset lists, Ubuntu 26.04 and Arch RISC-V availability, and the Alpine APKBUILD patch status were not verified. Reading the Alpine APKBUILD and finding it unpatched would upgrade the grade to yellow (clean-distro-build). Adding riscv64 to the Makefile dist matrix and CI with test execution would upgrade it further.

## 14. Investment Analysis

RISE check: no RISE-funded or RISE-published work on Mimir was found (RSS feed with 11 items, wheel builder, riseproject-dev GitHub searches found nothing). Not verified: the full RISE blog index. Effort figures below are engineering estimates, not sourced from primary data.

### 14.1 Functional Enablement

Verify that `GOOS=linux GOARCH=riscv64 CGO_ENABLED=0 go build ./cmd/mimir` succeeds and unit tests pass on riscv64 hardware or QEMU. Audit the Alpine APKBUILD for riscv64 patches. Extend DIST_ARCHES and the multiarch image platforms to include riscv64; the build image needs riscv64 handling for Rustanka and other tools.

### 14.2 Performance Optimization

Mimir's hot paths rely on compression and hashing libraries that fall back to generic Go on riscv64. Benchmarking is the first step; no data exists. Any assembly work would belong in klauspost/compress, xxhash and similar upstream libraries, not Mimir.

### 14.3 CI/CD Infrastructure

Add a riscv64 build and test job to test-build-deploy.yml on a native riscv64 runner (RISE offers riscv64 runners per RISE blog titles; availability not verified [NEEDS VERIFICATION]).

### 14.4 Ecosystem Enablement

Not applicable: Mimir has no dependent package ecosystem. Dependent Go libraries need riscv64 build verification (Section 9).

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Verify source build and tests on riscv64 | 1-2 | Chip company / RISE | High |
| Functional | Audit Alpine riscv64 package patches and update to current release | 1 | Alpine maintainer / chip company | Medium |
| Functional | Upstream riscv64 in DIST_ARCHES, build image, image platforms | 2-4 | Grafana Labs with contributor | High |
| CI/CD | Native riscv64 build and test job | 2-3 | Grafana Labs with contributor | High |
| Performance | Benchmark riscv64 vs arm64 on compression and hashing hot paths | 2-3 | Chip company | Medium |
| Performance | Optimize assembly in dependent libraries if bottlenecked | 4-8 per library | Library upstreams | Low |

## 15. References

- [grafana/mimir repository](https://github.com/grafana/mimir)
- [Grafana Mimir homepage](https://grafana.com/oss/mimir/)
- [Makefile](https://github.com/grafana/mimir/blob/main/Makefile)
- [test-build-deploy.yml](https://github.com/grafana/mimir/blob/main/.github/workflows/test-build-deploy.yml)
- [push-mimir-build-image.yml](https://github.com/grafana/mimir/blob/main/.github/workflows/push-mimir-build-image.yml)
- [grafana/mimir releases](https://github.com/grafana/mimir/releases)
- [Grafana Enterprise Metrics download page](https://grafana.com/docs/enterprise-metrics/latest/get-started/download/)
- [Alpine v3.23 community riscv64 mimir package](https://pkgs.alpinelinux.org/package/v3.23/community/riscv64/mimir)
- [Alpine mimir 3.0.0-r6 riscv64 build log](https://build.alpinelinux.org/buildlogs/build-3-23-riscv64/community/mimir/mimir-3.0.0-r6.log)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog](https://riseproject.dev/blog/)
- [RISE: Advancing Go on RISC-V](https://riseproject.dev/2025/04/04/advancing-go-on-risc-v-progress-through-the-rise-project/) (not read in full)
- [RISE Python wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [etcd-io/bbolt issue 160](https://github.com/etcd-io/bbolt/issues/160)
- [grafana/mimir PR 13970](https://github.com/grafana/mimir/pull/13970)
- [grafana/mimir PR 17414](https://github.com/grafana/mimir/pull/17414)
- [grafana/mimir PR 15139](https://github.com/grafana/mimir/pull/15139)
- [grafana/mimir PR 14590](https://github.com/grafana/mimir/pull/14590)
- [grafana/mimir PR 14357](https://github.com/grafana/mimir/pull/14357)
- [grafana/mimir PR 17207](https://github.com/grafana/mimir/pull/17207)
- [grafana/mimir PR 15470](https://github.com/grafana/mimir/pull/15470)
- [grafana/mimir PR 17183](https://github.com/grafana/mimir/pull/17183)
- [grafana/mimir PR 12648](https://github.com/grafana/mimir/pull/12648)
- [grafana/mimir PR 17066](https://github.com/grafana/mimir/pull/17066)
- [grafana/mimir PR 17065](https://github.com/grafana/mimir/pull/17065)
- [grafana/mimir PR 16377](https://github.com/grafana/mimir/pull/16377)
- [grafana/mimir commit 0f9cf35](https://github.com/grafana/mimir/commit/0f9cf35b423e700a9dd5c95df4279dd0dc725800)
