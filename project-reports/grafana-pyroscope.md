---
title: Grafana Pyroscope
parent: Project Reports
color: orange
dependencies:
  - name: Go
    relation: build-dependency
    criticality: critical
  - name: klauspost/compress
    relation: runtime-dependency
    criticality: critical
  - name: parquet-go/parquet-go
    relation: runtime-dependency
    criticality: critical
  - name: cespare/xxhash
    relation: runtime-dependency
    criticality: critical
  - name: zeebo/xxh3
    relation: runtime-dependency
    criticality: optional
  - name: bbolt
    relation: runtime-dependency
    criticality: critical
  - name: gRPC-Go
    relation: runtime-dependency
    criticality: critical
  - name: pprof
    relation: runtime-dependency
    criticality: critical
  - name: Prometheus
    relation: runtime-dependency
    criticality: critical
  - name: prometheus/client_golang
    relation: runtime-dependency
    criticality: critical
  - name: prometheus/common
    relation: runtime-dependency
    criticality: optional
  - name: prometheus/client_model
    relation: runtime-dependency
    criticality: optional
  - name: hashicorp/raft
    relation: runtime-dependency
    criticality: critical
  - name: minio-go
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="grafana-pyroscope" %}

# Grafana Pyroscope

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange<br/>
**Scope:** RISC-V (riscv64/linux) support status for Grafana Pyroscope<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Grafana Pyroscope is a continuous profiling database and server, written in Go. It results from the merge of Grafana Phlare (launched by Grafana Labs in 2022) and Pyroscope (founded in 2021 by Ryan Perry and Dmitry Filimonov), per the [Grafana Pyroscope page](https://grafana.com/oss/pyroscope/). The module is `github.com/grafana/pyroscope/v2` (go 1.26.10, toolchain go1.26.11) in [grafana/pyroscope](https://github.com/grafana/pyroscope) at commit ec63d6d87a8b (2026-12-04).

Governance and licensing:
- Foundation: none. The project is led by Grafana Labs ("Grafana Labs is proud to lead the development of the Grafana Pyroscope project"). It is not in the CNCF or Linux Foundation. The page does not state governance or license; the repo does.
- License: AGPL-3.0-only by default (LICENSING.md). Apache-2.0 applies to lidia, og/pkg/agent/profiler, og/pkg/agent/ebpfspy, og/packages/pyroscope-flamegraph and og/packages/pyroscope-models. Vendored code keeps upstream licenses.
- Governance (GOVERNANCE.md): team members on a private mailing list, maintainers listed in MAINTAINERS.md, rough consensus with a supermajority vote fallback. Team membership requires at least 3 months of ongoing contributions.
- Maintainers (MAINTAINERS.md, all Grafana Labs): Anton Kolesnikov, Christian Simon, Cyril Tovena, Dmitry Filimonov, Ryan Perry. Area maintainers: docs (Eve Meelan), ebpf (Tolya Korniltsev).
- Commit activity: top committers in the shallow clone history are Christian Simon (985), Cyril Tovena (652), Anton Kolesnikov (270), Tolya Korniltsev (256) and Aleksandar Petrov (196). The 30 most recent commits (2026-11-25 to 2026-12-04) are mostly Grafana staff and bots, with a few external contributors.
- RISE Project: Grafana is not a member. The [RISE members page](https://riseproject.dev/members/) lists 8 Premier members (Alibaba Damo, Google, MediaTek, NVIDIA, Qualcomm, Red Hat, SiFive, Tenstorrent) and 12 General members shown (the page says 13, so one entry may be missing from this count) [NEEDS VERIFICATION]. Grafana is not among them.

Community stance on new ports: no stated policy exists in the repo and no riscv mention exists in docs or code. The issue and PR trackers contain zero riscv results (see Section 11). No sponsor-driven RISC-V work is known.

## 2. Port History and Upstreaming Timeline

No RISC-V port exists, so there is no port history.

| Date | Event | Source |
|---|---|---|
| 2022-05-31 | Commit a03bad2310e0 ("Add go build and the first skeleton", Cyril Tovena) first adds vendored golang.org/x/sys and prometheus/procfs files that contain riscv64 files. These are incidental upstream vendor files, not a RISC-V port. | Local `git log -S` on a shallow clone [NEEDS VERIFICATION] |
| 2026-12-04 | Searches for riscv, riscv64 and risc-v in issues, PRs, commits and code of grafana/pyroscope return 0 results. | grafana/pyroscope issue, PR, commit and code search, 2026-12-04 |

- First riscv commit: none found. `git log --grep` for riscv and risc-v returned nothing. The available history is shallow (4374 commits), so older commits were not checked.
- Key contributors with RISC-V work: none.
- Fully upstream: not applicable, there is nothing to upstream. No out-of-tree patch set was found.

## 3. Upstream Support Tier

There is no formal tier policy. The repo has no PLATFORMS.md or SUPPORT.md. The [supported-platforms docs](https://grafana.com/docs/pyroscope/latest/configure-client/supported-platforms/) are a per-SDK matrix (Go, Java, .NET, Python, Ruby, Rust, Node.js) covering Linux x86_64, Linux ARM64, macOS x86_64, macOS ARM64 and Windows x64. The raw docs file has 0 "riscv" matches.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Official release binaries | Yes (.goreleaser.yaml, goamd64 v2) | Yes | None found (inferred from goreleaser config; Data not available: release asset list) [NEEDS VERIFICATION] |
| Docker image platform | linux/amd64 | linux/arm64/v8 | None |
| Documented as supported | Yes | Yes | No |
| CI build and test | Yes (x86 runners) | Built via QEMU in multi-arch image builds | None |

## 4. Technical Architecture and RISC-V-Specific Subsystems

The repo is pure Go with no architecture-specific code of its own:
- No assembly files (.s, .S), no C or C++ sources, and no `vendor/` directory.
- No files named `*_amd64*`, `*_arm64*` or `*_riscv64*`, and no `arch/riscv/` directory.
- 13 Go files carry `//go:build` constraints, none for amd64, arm64 or riscv64 (they are OS-based, test-only, UI-embed or Go-version tags).
- A search for `__riscv`, `__x86_64__` and `__aarch64__` found 0 files.
- Code search for "vfloat32m1_t" returned 0 results (no RVV intrinsics). "rvv" returned 2 false positives (a hash substring in go.mod.sum and base64 text in a credentials file).

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Hand-tuned assembly in repo | None | None | None |
| C intrinsics / scalar C fallback | None | None | None |
| Go source | Portable | Portable | Portable in principle, untested |
| SIMD / compression / hashing | Provided by dependencies (Section 9) | Provided by dependencies | Pure-Go fallbacks in dependencies, not verified |
| eBPF profiling (lidia, Alloy) | Linux, see note | Linux | Not checked |

Note: eBPF profiling lives in Grafana Alloy, not in this repo's server build. The in-repo `lidia` module (ELF symbolization, Apache-2.0, owner Tolya Korniltsev) was not checked for riscv64. Data not available: riscv64 status of lidia and of the eBPF path.

## 5. Build System, Cross-Compilation, and Toolchain

Upstream build (Makefile lines 169-175):
- pyroscope: `GOOS=$(GOOS) GOARCH=$(GOARCH) GOAMD64=v2 CGO_ENABLED=0 go build -tags "netgo $(EMBEDASSETS) disable_grpc_modules" -ldflags "-extldflags \"-static\" ..." ./cmd/pyroscope`
- profilecli: the same without netgo.
- GOARCH defaults to `go env GOARCH` (Makefile line 15). GOAMD64=v2 is ignored on other architectures.
- Toolchain: Go 1.26.x only. There is no cgo, so no GCC or Clang minimum applies. The web UI is embedded via the EMBEDASSETS tag and needs node and yarn (not examined).
- Image targets (Makefile lines 284-287) build only linux/arm64 and linux/amd64 and merge them with `docker buildx imagetools create`.
- QEMU (docker/setup-qemu-action v3.7.0) is used at ci.yml:146 and 172, release.yml:45 and weekly-release.yml:46 only to build multi-arch Docker images. There is no riscv64 QEMU usage.

Inferred riscv64 cross-build, NOT documented upstream and NOT tested by any source:
- `GOOS=linux GOARCH=riscv64 CGO_ENABLED=0 go build -tags "netgo disable_grpc_modules" -ldflags "-extldflags \"-static\"" ./cmd/pyroscope`
- `GOOS=linux GOARCH=riscv64 CGO_ENABLED=0 go build -tags disable_grpc_modules ./cmd/profilecli`
- `make GOOS=linux GOARCH=riscv64 go/bin` (the target is suggested by Makefile lines 170 and 318, not verified).

Documentation: BUILDING.md, INSTALL, docs/building.md, docs/cross-compilation.md, CMakeLists.txt and any riscv64 Dockerfile are absent. README.md line 83 points to the external get-started guide, which was not reviewed. Known build failures: none reported, and none tested. Whether all dependencies compile for riscv64 was not verified (no `go list` or `go vet` run).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Server (monolith / microservices) | Released | Released | No release, build untested |
| profilecli | Released | Released | No release, build untested |
| Docker images | Yes | Yes | No |
| Go SDK profiler (grafana/pyroscope-go) | Documented | Documented | Not documented (0 riscv64 issues in that repo [NEEDS VERIFICATION]) |
| eBPF auto-instrumentation (Alloy) | Linux | Linux | Not checked |

- Functional gaps: no official riscv64 artifact. Whether the server runs on riscv64 is unknown.
- Performance gaps: Data not available. No benchmark exists, and no RISE blog post about Pyroscope was found. Not verified: public riscv64 benchmarks.
- Security hardening gaps: Data not available: not searched.
- NaN and floating-point semantics: Data not available. No issues in grafana/pyroscope match "riscv nan floating".

## 7. CI/CD Infrastructure

The repo has 15 workflows in .github/workflows: backport, ci, frontend, fuzzer, helm-ci, helm-integration-httproute, helm-release, push-example-images, release, renovate-config-validator, test-examples, update-contributors, update-examples-cron, update-homebrew-formulas, weekly-release. A case-insensitive grep for riscv across the repo, and across .github, .goreleaser* and Makefile*, matched 0 files.

- ci.yml triggers: push to main and pull_request (lines 2-7).
- Runners: `ubuntu-x64`, `ubuntu-x64-large`, `ubuntu-x64-small`, or `ubuntu-latest` when the owner is not grafana. All x86. Two multi-line `runs-on` values were not examined, but neither matched riscv.
- No .gitlab-ci.yml, Jenkinsfile, .cirrus.yml or CircleCI, Drone, Buildkite or Travis config was found [NEEDS VERIFICATION].
- RISE runner usage: none found.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Build job | Yes | Docker image build under QEMU | None |
| Test job | Yes (x86 runners) | No native arm runner found | None |
| Release job | goreleaser, linux/amd64 | goreleaser, linux/arm64 | None |
| Hardware | ubuntu-x64 family | Emulated | None |

## 8. Distribution and Release Status

- Official riscv64 binaries: none found. Data not available: the GitHub release asset list. The conclusion is inferred from .goreleaser.yaml, which lists only amd64 and arm64 in every `goarch` list, with Docker platforms linux/amd64 (line 145) and linux/arm64/v8 (line 162). The newest tags are weekly builds such as weekly-f199-e10581661 (asset names unknown).
- PyPI `grafana-pyroscope`: no such package. The unrelated `pyroscope` package is an old "The PyroScope Project" project. The client SDK `pyroscope-io` 2.0.0 ships macOS arm64/x86_64, manylinux2014 and musllinux aarch64/x86_64 wheels and an sdist, with no riscv64 wheel.
- RISE GitLab wheel index: no grafana-pyroscope entry.
- Ubuntu 26.04 (resolute): searches for "Grafana Pyroscope" and "pyroscope" on [packages.ubuntu.com](https://packages.ubuntu.com/search?keywords=pyroscope&suite=resolute&searchon=names&section=all) show no package. Not packaged.
- Arch Linux RISC-V ([archriscv.felixc.at](https://archriscv.felixc.at/)): no listing was confirmed [NEEDS VERIFICATION]. Data not available: Debian, Fedora and Arch package status.

What a user must do: build from source with the Go toolchain using the inferred commands in Section 5, plus the UI build (node and yarn) if the embedded UI is wanted. This is untested.

## 9. Dependencies

The build is pure Go (CGO_ENABLED=0), so riscv64 support depends on the Go toolchain and on each dependency's assembly and build tags. "Not verified" means no riscv64 test run was observed.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| Go | Compiler and runtime, build dependency (1.26.x) | linux/riscv64 is a supported Go port | Not verified | Not applicable here | No blocking issue found; see [go report](go.md) |
| klauspost/compress | Compression (zstd, snappy, s2), v1.20.2 | Likely OK: pure-Go fallbacks, compress/internal/le/unsafe_enabled.go and unsafe_disabled.go mention riscv64; 30 go:build lines reference amd64/arm64 | Not verified | Library | 0 riscv64 issues; see [klauspost-compress](klauspost-compress.md) |
| parquet-go/parquet-go | Block storage format, SIMD asm, v0.32.0 | Likely OK: amd64 asm guarded by `!purego && amd64` (plus a goexperiment.simd path), Go fallbacks `purego \|\| !amd64`; no riscv64 file | Not verified | Library | 0 issues for riscv64 and riscv; see [parquet-go-parquet-go](parquet-go-parquet-go.md) |
| cespare/xxhash | Hashing, asm on amd64/arm64, v2.3.0 | OK in principle: pure-Go fallback, 2 build-tag lines, no riscv64 file | Not verified | Library | 0 issues; see [xxhash](xxhash.md) |
| zeebo/xxh3 | Hashing, amd64 SIMD, v1.1.0 (indirect) | OK in principle: pure-Go fallback, 2 build-tag lines | Not verified | Library | 0 issues; no project report found |
| bbolt | Embedded KV store, mmap (etcd-io/bbolt v1.5.0) | Supported: internal/common/bolt_riscv64.go exists | Cross-arch CI workflow (.github/workflows/cross-arch-test.yaml) mentions riscv64, results not verified | Library | Only hit is #160, a closed Go 1.10 build break; no bbolt report found |
| gRPC-Go | RPC, v1.84.0 (also connectrpc, grpc-gateway) | Pure Go, expected OK | Not verified | Library | 0 riscv64 issues; see [grpc-go](grpc-go.md) |
| pprof | Profile format and tools (google/pprof) | Pure Go, expected OK | Not verified | Library | 0 riscv64 issues |
| Prometheus | Metrics and TSDB code, v0.311.3 | Pure Go, expected OK | Not verified | Library | 0 riscv64 issues; see [prometheus](prometheus.md) |
| prometheus/client_golang | Metrics client | Pure Go, expected OK | Not verified | Library | See [prometheus-client_golang](prometheus-client_golang.md) |
| prometheus/common | Shared Prometheus code | Pure Go, expected OK | Not verified | Library | Data not available: no separate search |
| prometheus/client_model | Metrics protobuf model | Pure Go, expected OK | Not verified | Library | Data not available: no separate search |
| hashicorp/raft | Consensus for the metastore (v1.8.0, raft-wal) | Pure Go, expected OK | Not verified | Library | 0 riscv64 issues; not in projects.yml |
| minio-go | S3 client for object storage, v7.1.0 | Pure Go, expected OK | Not verified | Library | Not searched |

Other components not in the required list:
- grafana/pyroscope-go and godeltaprof (Go SDK): pure Go; its own repo has 0 riscv64 issues. Not checked further.
- lidia (in-repo module): not checked for riscv64.

Deep-dive on SIMD and assembly dependencies: klauspost/compress, parquet-go, cespare/xxhash and zeebo/xxh3 carry amd64 (and for some, arm64) assembly with portable Go fallbacks. These fallbacks are the likely riscv64 path, and none was run on riscv64. Recommended verification is a `GOARCH=riscv64` build and test run of these four, which no source performed. Recursion to second-level dependencies was not performed. Data not available: transitive dependency tree.

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| none | No riscv64 issues or PRs exist | n/a | n/a | All searches returned 0 |

Searches of grafana/pyroscope on 2026-12-04 found 0 matches for: "riscv", "riscv64" and "risc-v" on repo:grafana/pyroscope as issues and as PRs; commit search for "riscv" and "riscv64"; code search for "riscv" and "riscv64"; "riscv64 performance" and "riscv64 bug ... is:open" issue searches. No public page on riscv64 Pyroscope support was found. Correctness bugs: none found. Caveat: the searches only matched the literal terms, not other spellings.

## 12. Objections and Upstream Blockers

- Stated objections: none (no discussion exists).
- Technical blockers: none found in the Pyroscope source. The unknowns are dependency behavior on riscv64 (Section 9) and the eBPF/lidia path (not checked).
- Organizational blockers: Grafana Labs leads the project, is not a RISE member, and has no recorded RISC-V work. Adding a riscv64 CI job would require runners not in the current x86-only fleet.
- Acceptance probability: Data not available. No upstream request or PR exists to assess.

## 13. Readiness Assessment

- **Color:** orange (no-upstream-ci)
- **Release provider:** none

Justification: Step 0 does not apply (compiled Go server binaries). Step 1 gives orange: the [.goreleaser.yaml](https://github.com/grafana/pyroscope/blob/main/.goreleaser.yaml) and the 15 CI workflows target only linux/amd64 and linux/arm64 on x86 runners, and there is zero riscv/riscv64/risc-v in issues, PRs, commits, code, docs and CI (clone at ec63d6d87a8b, 2026-12-04). There is no Ubuntu resolute package and no riscv64 release artifact was found, so no distribution floor applies. It is not red (no evidence of breakage) and not grey (the build is pure Go with CGO_ENABLED=0 on a riscv64-capable toolchain, and key dependencies have portable fallbacks or explicit riscv64 support such as bbolt), so a riscv64 build is plausible but untested. Primary source: [supported-platforms docs](https://grafana.com/docs/pyroscope/latest/configure-client/supported-platforms/). The sub-type "no-upstream-ci" is not one of the skill's listed orange cases; "downstream-only" would be wrong because no distro ships it. Not an optimization-purpose project (observability tool). The deciding facts date from 2026-12-04. Confidence is medium: the GitHub release asset list is not available so "no riscv64 asset" is inferred from goreleaser config [NEEDS VERIFICATION], and the issue and PR searches covered only the literal terms riscv, riscv64 and risc-v.

Pending work that could change the grade: none found. There are no open riscv64 issues or PRs in grafana/pyroscope and no RISE involvement (no RISE blog post, repo or runner usage mentions Pyroscope; the [RISE blog feed](https://riseproject.dev/feed/) was only partly reviewed). A grade change would need an upstream riscv64 build and test CI job, or a riscv64 release target. The Alloy/eBPF profiling path and the in-repo lidia module were not checked for riscv64.

## 14. Investment Analysis

RISE check: no RISE blog post, riseproject-dev repository, wheel-builder entry or runner usage for Pyroscope or Grafana was found (org:riseproject-dev has 0 matches for "Pyroscope" and "Grafana"; Pyroscope is not in the [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/) supported list). No work is already covered. Effort figures below are estimates by the author, not sourced.

### 14.1 Functional Enablement

Cross-build `GOARCH=riscv64` of pyroscope and profilecli, run the unit test suite on riscv64 hardware or emulation, and fix any dependency failures. Run the klauspost/compress, parquet-go, xxhash and xxh3 test suites on riscv64 to confirm the pure-Go fallbacks. Check the lidia module and the Alloy eBPF path.

### 14.2 Performance Optimization

No profile data exists. After functional enablement, benchmark the hot paths (parquet-go encoding, compression, hashing) on riscv64 against arm64, and consider RVV work in upstream dependencies if the fallbacks are slow. Not sizable until data exists.

### 14.3 CI/CD Infrastructure

Add a riscv64 build and test job (cross-compile plus native runner) and, if wanted, a linux/riscv64 target in .goreleaser.yaml and the Docker platforms. All current runners are x86.

### 14.4 Ecosystem Enablement

Not applicable: no dependent package ecosystem (Section 10 omitted). The Go SDK and eBPF agent path should be assessed separately.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | riscv64 cross-build and unit tests of pyroscope and profilecli, dependency fixes | 2-4 | Chip company / community with Grafana review | High |
| Functional | Verify SIMD-fallback dependencies (klauspost/compress, parquet-go, xxhash, xxh3) on riscv64 | 1-2 | Chip company | High |
| Functional | Assess lidia and Alloy eBPF path | 1-2 | Chip company with Grafana | Medium |
| CI/CD | Upstream riscv64 build and test job, optional release target | 2-3 | Chip company, Grafana maintainers | High |
| Performance | Benchmark vs arm64 and tune hot paths | 2-4 | Chip company | Low |

## 15. References

- [grafana/pyroscope repository](https://github.com/grafana/pyroscope) (shallow clone at commit ec63d6d87a8b84af2ceaa453fdf433265aecbb54, 2026-12-04)
- [.goreleaser.yaml](https://github.com/grafana/pyroscope/blob/main/.goreleaser.yaml)
- [Pyroscope supported platforms docs](https://grafana.com/docs/pyroscope/latest/configure-client/supported-platforms/)
- [Grafana Pyroscope open source page](https://grafana.com/oss/pyroscope/)
- [Pyroscope get started guide](https://grafana.com/docs/pyroscope/latest/get-started/)
- [RISE members](https://riseproject.dev/members/)
- [RISE blog feed](https://riseproject.dev/feed/)
- [RISE blog](https://riseproject.dev/blog/)
- [RISE Python wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
- [Ubuntu package search, pyroscope in resolute](https://packages.ubuntu.com/search?keywords=pyroscope&suite=resolute&searchon=names&section=all)
- [Arch Linux RISC-V package search](https://archriscv.felixc.at/)
- [PyPI pyroscope-io](https://pypi.org/pypi/pyroscope-io/json)
- [PyPI grafana-pyroscope (404)](https://pypi.org/pypi/grafana-pyroscope/json)
