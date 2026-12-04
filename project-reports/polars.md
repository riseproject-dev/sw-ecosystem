---
title: Polars
parent: Project Reports
color: orange
dependencies:
  - name: Rust
    relation: build-dependency
    criticality: critical
  - name: maturin
    relation: build-dependency
    criticality: critical
  - name: Python
    relation: runtime-dependency
    criticality: critical
  - name: pyo3
    relation: runtime-dependency
    criticality: critical
  - name: NumPy
    relation: runtime-dependency
    criticality: optional
  - name: jemalloc
    relation: runtime-dependency
    criticality: critical
  - name: aws-lc-rs
    relation: runtime-dependency
    criticality: optional
  - name: BLAKE3
    relation: runtime-dependency
    criticality: critical
  - name: zstd
    relation: runtime-dependency
    criticality: critical
  - name: LZ4
    relation: runtime-dependency
    criticality: critical
  - name: zlib-rs
    relation: runtime-dependency
    criticality: critical
  - name: brotli
    relation: runtime-dependency
    criticality: optional
  - name: snappy
    relation: runtime-dependency
    criticality: optional
  - name: simd-json
    relation: runtime-dependency
    criticality: optional
  - name: hwloc
    relation: runtime-dependency
    criticality: optional
  - name: rayon
    relation: runtime-dependency
    criticality: critical
---

{% include dependency-graph.html slug="dependencies" subset="polars" %}

# Polars

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for Polars<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Polars is a DataFrame library written in Rust with Python bindings, built with Cargo and maturin. Repository: [pola-rs/polars](https://github.com/pola-rs/polars); homepage: [pola.rs](https://pola.rs/). The workspace version at commit ab14f98 (2026-12-04) is 0.55.1; the latest PyPI release is polars 2.2.0 (uploaded 2026-11-24). The `polars` PyPI package is a pure-Python `py3-none-any` wheel; native code ships in separate `polars-runtime-32`, `polars-runtime-64` and `polars-runtime-compat` maturin packages.

Governance: Polars is run by the company Polars B.V., founded by Ritchie Vink and Chiel Peters, MIT licensed ([pola.rs](https://pola.rs/)). It has no foundation. [`.github/CODEOWNERS`](https://github.com/pola-rs/polars/blob/main/.github/CODEOWNERS) names @ritchie46 and @c-peters as default owners; that these are the founders is an inference from names [NEEDS VERIFICATION]. Path owners include @orlp (/crates/), @coastalwhite (polars-parquet), @alexander-beedie (polars-sql, polars-python) and @MarcoGorelli (polars-time). Employers of the other contributors are not stated in the repository. Polars is not a RISE member: it is absent from the [RISE members list](https://riseproject.dev/members/).

Community stance on new ports: no documented policy. The repository has no PLATFORMS.md, SUPPORT.md or GOVERNANCE.md, and the docs tree has no platforms page. Data not available: any maintainer statement on accepting riscv64. No issues matching "riscv", "riscv64" or "risc-v" were found, but this is not fully verified [NEEDS VERIFICATION].

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2026-03-18 | actions/setup-python#1288 opened: no riscv64 Python builds in actions/python-versions | [setup-python#1288](https://github.com/actions/setup-python/issues/1288) |
| 2026-04-01 | threexc (Trevor Gamblin, RISE Project) opens PR #27149 adding riscv64 wheel builds; blocked on setup-python#1288 | [polars#27149](https://github.com/pola-rs/polars/pull/27149) |
| 2026-04-02 | orlp asks whether it is blocked on setup-python#1288; PR converted to draft | [polars#27149](https://github.com/pola-rs/polars/pull/27149) |
| 2026-04-03 / 04-07 | Review comments from coastalwhite and luhenry (both resolved) | [polars#27149](https://github.com/pola-rs/polars/pull/27149) |
| 2026-06-23 | RISE opens python-wheels#41 "polars-runtime riscv64 support" | [python-wheels#41](https://github.com/riseproject-dev/python-wheels/issues/41) |
| 2026-08-17 | RISE comment: "1.42.1 support added in: #217" (polars-runtime riscv64 wheel built in RISE's repository) | [python-wheels#41](https://github.com/riseproject-dev/python-wheels/issues/41) |
| 2026-09-08 | setup-python#1288 closed via PR #1302 (`mirror` input) | [setup-python#1288](https://github.com/actions/setup-python/issues/1288) |
| 2026-10-27 | python-wheels#41 closed as completed by justeph, reopened the same day by threexc | [python-wheels#41](https://github.com/riseproject-dev/python-wheels/issues/41) |
| 2026-11-10 | PR #27149 rebased, simplified, switched to the RISE setup-python mirror, musl build dropped, marked ready for review | [polars#27149](https://github.com/pola-rs/polars/pull/27149) |
| 2026-11-11 | luhenry suggests setup-python v7.1.0 with the RISE python-versions mirror; adopted | [polars#27149](https://github.com/pola-rs/polars/pull/27149) |
| 2026-11-18 | Commit f5cda2f4 "feat(python): Add scan_database (#30331)" by nameexhaustion adds an incidental `riscv64` arch-name string in the ADBC manifest code. Not a port. | repository at ab14f98, `crates/polars-database/src/database/backend/adbc/manifest.rs` |
| 2026-11-20 / 11-24 | Author asks orlp for thoughts; rebases again. No maintainer reply is recorded. | [polars#27149](https://github.com/pola-rs/polars/pull/27149) |

Key contributors: threexc (Trevor Gamblin, RISE Project) is the author; luhenry (RISE) reviewed; coastalwhite and orlp (Polars maintainers) commented.

Fully upstream: no. No riscv64 commit is merged. The last 1000 commits contain no riscv commit. Not verified: full commit history, so an older riscv commit cannot be ruled out. The only in-repository riscv mention is the arch-name string above.

## 3. Upstream Support Tier

No formal tier policy exists in the repository (no platforms or support document). Evidence of support is therefore taken from CI and release artifacts.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Wheel release target | x86_64 gnu, musl, macOS, Windows | aarch64 gnu, musl, macOS, Windows | none (PR #27149 open) |
| Runner in release workflow | ubuntu-latest, macos-15-intel, windows-latest | linux-arm-large, macos-15, windows-11-arm | none |
| PyPI native wheels (polars-runtime-32 2.2.0) | yes | yes | no |
| Release workflow trigger | workflow_dispatch only | same | n/a |

riscv64 is not a supported platform upstream. Sources: [release-python.yml](https://github.com/pola-rs/polars/blob/main/.github/workflows/release-python.yml) at ab14f98; [PyPI polars](https://pypi.org/project/polars/).

## 4. Technical Architecture and RISC-V-Specific Subsystems

Polars is Rust. The repository contains no `.c`, `.S` or `.s` files, no JIT backend and no RVV code. Counts of `target_arch = "..."` occurrences across Rust sources: x86_64 43 (15 files), aarch64 14 (7 files), riscv64 1 (mapping only), wasm32 9.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| AVX512 filter (`polars-compute/src/filter/avx512.rs`, feature `simd`) | intrinsics | none | missing; scalar fallback `filter/scalar.rs` |
| Carry-less multiply (`polars-utils/src/clmul.rs`) | PCLMULQDQ intrinsics | NEON `vmull_p64` | `portable_clmul64`, scalar; no Zbc/Zvbc |
| Tick counter (`polars-utils/src/tick_counter.rs`) | rdtsc | `mrs cntvct_el0` asm | `std::time::Instant` fallback; no rdcycle/rdtime |
| cpuid (`polars-utils/src/cpuid.rs`) | yes | n/a | missing; no runtime feature detection |
| Memory helpers (`mem.rs`, `byte_source.rs`) | x86_64 branch | aarch64 branch | generic path, scalar |
| ADBC manifest arch name | mapped | mapped | mapped (string only) |
| RVV / vector | n/a | n/a | missing |

No riscv64 component is hand-tuned or uses intrinsics. Under `riscv64`, builds get scalar Rust fallbacks. ISA extensions used: none. Rust dependencies with SIMD paths (simd-json, simdutf8, atoi_simd, argminmax) were not audited for riscv64 behavior; they reportedly have scalar fallbacks on non-x86/ARM targets, based on manifests only [NEEDS VERIFICATION]. Source: repository at commit ab14f98.

## 5. Build System, Cross-Compilation, and Toolchain

Build system: Rust/Cargo plus maturin. No CMake, Docker or configure scripts. The [README](https://github.com/pola-rs/polars/blob/main/README.md) "Compile Polars from source" steps: install Rust, `pip install maturin`, then `cd py-polars` and one of `make build`, `make build-debug`, `make build-release`, `make build-nodebug-release`, `make build-debug-release`, `make build-dist-release`. The Makefile targets run `maturin develop -m <RUNTIME_CARGO_TOML> --features backtrace_filter [--release|--profile ...] --uv`.

Toolchain: `rust-toolchain.toml` pins `nightly-2026-09-01`. Nightly is needed because default features are `["full", "nightly"]` (nightly includes simd) and the x86 builds use `-Z tune-cpu`. Edition 2024; no `rust-version` (MSRV) declared. No GCC/Clang minimum is documented.

The root Makefile defines extra RUSTFLAGS/CFLAGS (sse/avx2/bmi, `-Z tune-cpu=skylake`) only under `ifeq ($(ARCH),amd64)`; there is no riscv64 branch, so a riscv64 `make` build gets no extra target-feature flags. The aarch64 Linux release build sets `JEMALLOC_SYS_WITH_LG_PAGE=16`; no equivalent exists for riscv64.

Cross-compilation and QEMU: none documented, no QEMU use anywhere in the repository. A command such as `maturin build --release -m py-polars/runtime/polars-runtime-32/Cargo.toml --target riscv64gc-unknown-linux-gnu` is an inference from the maturin workflow, not upstream documentation, and was not run. PR #27149 uses a native RISE runner instead of cross-compiling. A related project, mypyc/ast_serialize, resolved its riscv64 wheel request through maturin cross-compilation ([ast_serialize#64](https://github.com/mypyc/ast_serialize/issues/64), closed 2026-05-16 via PR #66).

Known build failures on riscv64: none found. Not verified: no riscv64 build of Polars from source has been confirmed. Without a riscv64 wheel, `pip install polars` on riscv64 needs a source build of the runtime package from the sdist with the pinned nightly Rust.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

- Functional gaps: no known functional gap, because no riscv64 functional testing evidence exists. Data not available: any riscv64 test run of the Polars test suite (checked: repository CI, PR #27149, python-wheels#41).
- Performance gaps: no benchmark data. No riscv64 performance issues were found. Data not available: public riscv64 benchmarks. By code reading, riscv64 lacks the AVX512 filter path, PCLMULQDQ/NEON clmul and cycle-counter paths, so those operations run scalar code. The magnitude is not measured.
- Security hardening gaps: Data not available.
- NaN / floating-point semantics: no matching riscv NaN or floating-point issues were found. No known issue.

## 7. CI/CD Infrastructure

No riscv64 CI exists upstream. All 22 workflows in `.github/workflows/` at ab14f98 contain no case-insensitive match for "riscv", "riscv64", "risc-v", "rv64" or "qemu", and neither do `.cargo`, Makefiles and Dockerfiles. No other CI system files exist in the repository root (.gitlab-ci.yml, Jenkinsfile, .cirrus.yml, .circleci, .travis).

`release-python.yml` is `workflow_dispatch` only. Even if PR #27149 merges, it would add a riscv64 build to the dispatch-only release workflow, not push or pull_request CI.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Release wheel build job | linux-x64 (ubuntu-latest), linux-musl-x64 | linux-arm64 (linux-arm-large), linux-musl-arm64 | none (PR #27149 proposes `linux-riscv64` on `ubuntu-24.04-riscv`) |
| Test wheel step | yes (not musl) | yes (not musl) | none |
| QEMU | no | no | no |
| RISE runner | n/a | n/a | proposed in PR only |

PR #27149 proposes target `riscv64gc-unknown-linux-gnu` on the RISE RISC-V runner label `ubuntu-24.04-riscv`, uses setup-python v7.1.0 with a `mirror` pointing to the [RISE python-versions manifest](https://github.com/riseproject-dev/python-versions), and upgrades pip in the Test wheel step (riscv64 needs pip 24.1 or newer). The RISE runners GitHub App must be enabled for the repository. A dry run on the author's fork showed riscv64 builds passing; Windows and win-arm64 failures and network timeouts in tests were reported as unrelated [NEEDS VERIFICATION: one source says "passing or still running"]. Data not available: current CI status of the PR. Hardware used by the RISE runners: Data not available for this project; see [RISE runners announcement](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/).

## 8. Distribution and Release Status

- PyPI: polars 2.2.0 ships only `polars-2.2.0-py3-none-any.whl` and the sdist. Scanning all 435 releases of `polars` found 0 files containing "riscv". polars-runtime-32 2.2.0 has wheels for macOS x86_64/arm64, manylinux_2_17 x86_64/aarch64, musllinux_1_2 x86_64/aarch64, win_amd64, win_arm64, and an sdist; no riscv64 wheel. polars-runtime-64 and polars-runtime-compat were not checked.
- RISE: RISE builds polars-runtime riscv64 wheels in [python-wheels](https://github.com/riseproject-dev/python-wheels) (1.42.1 added via PR #217, update to 1.43.2 in PR #226), tracked in [python-wheels#41](https://github.com/riseproject-dev/python-wheels/issues/41). The legacy [wheel builder](https://riseproject.gitlab.io/python/wheel_builder/) lists polars-runtime-32 and polars-runtime-64. Discrepancy: the GitLab PyPI simple index for polars (`gitlab.com/api/v4/projects/56254198/packages/pypi/simple/polars/`) showed 0 riscv64 files and looked like a PyPI mirror, which does not show the riscv64 runtime wheels that python-wheels#41 describes. The index checked was for `polars`, not `polars-runtime-32`, so these may not conflict. Also, 1.42.1 (comment) versus 1.43.2 (commit titles) is unclear as to which version is currently published.
- Ubuntu 26.04 (resolute): packages.ubuntu.com lists no package named "Polars" in resolute; Launchpad lists a source package named "polars" with `latest_published_component_name` null, which was not resolved [NEEDS VERIFICATION]. No polars package is in resolute per the readiness grade.
- Debian: no source package named polars was found at `sources.debian.org` [NEEDS VERIFICATION, single source]. Fedora: not checked. Arch riscv64: not checked (an x86_64 Arch listing of python-polars-runtime-compat was seen; the Arch riscv mirror directories showed no polars match, a weak result).
- GitHub release assets of pola-rs/polars: Not verified.

What a user must do today: install the RISE-built polars-runtime wheel from RISE's wheel index [NEEDS VERIFICATION of the install route], or build from the sdist with the pinned nightly Rust toolchain.

## 9. Dependencies

Dependency data comes from manifests in the repository (Cargo.toml workspace, polars-ooc, polars-io, polars-parquet, polars-arrow, polars-ops, polars-compute, polars-async). Data not available: dependency graph and Ubuntu 26.04 riscv64 package status for any dependency. "Not checked" below means no riscv64 evidence was collected.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| Rust | Build toolchain (nightly-2026-09-01 pinned) | `riscv64gc-unknown-linux-gnu` target exists and is used in PR #27149 | Not checked | n/a | rustc |
| maturin | Wheel build tool | Not checked directly; riscv64 maturin wheels reported published (discuss.python.org snippet, page not verified) [NEEDS VERIFICATION] | Not checked | Not checked | PyO3 |
| Python | Runtime | CPython officially supports RISC-V per RISE post | Not checked | RISE python-versions mirror used by PR #27149 | [RISE post](https://riseproject.dev/2026/08/24/python-now-officially-supports-risc-v/) |
| pyo3 | Rust-Python bindings (0.30) | Not checked | Not checked | Not checked | Data not available: not searched |
| NumPy | Optional runtime (numpy crate 0.30 for bindings) | Not checked | Not checked | Mentioned as downstream demand in setup-python#1288 | Data not available |
| jemalloc | Allocator (tikv-jemallocator 0.7.0, tikv-jemalloc-sys 0.7.1, patched to git pola-rs/jemallocator rev ad55c8c4), default `fast_alloc` on unix | Bundled configure on riscv64gc-gnu fixed upstream (jemallocator#36 and jemalloc#2323 closed); open: tikv/jemallocator#118 (riscv64gc-musl, 2025-02-14), jemalloc/jemalloc#2399 (riscv64 cross build, 2023-03-21) | Unknown | Unknown | Page-size risk not verified |
| aws-lc-rs | Parquet encryption crypto (aws-lc-rs 1.15 / aws-lc-sys) | Supported upstream: aws-lc-rs#714, #735, #874 and aws-lc#3691 all closed | Polars-side unknown | Unknown | AWS |
| BLAKE3 | File cache hash (1.8.2) | Portable fallback; no riscv search done | Not checked | Not checked | Data not available |
| zstd | Compression (zstd 0.14, zstd-sys vendored C) | Not searched | Not checked | Not checked | Data not available |
| LZ4 | Compression (lz4 1.24, lz4-sys C; lz4_flex 0.14 pure Rust) | Not searched | Not checked | Not checked | Data not available |
| zlib-rs | flate2 backend, pure Rust | Not searched | Not checked | Not checked | Data not available |
| brotli | Compression (9), pure Rust | Not searched | Not checked | Not checked | Data not available |
| snappy | Compression (snap 1), pure Rust | Not searched | Not checked | Not checked | Data not available |
| simd-json | JSON parsing (0.18) | Not verified; scalar fallbacks reportedly exist [NEEDS VERIFICATION] | Not checked | Not checked | Data not available |
| hwloc | Optional `numa` feature (hwlocality-sys 0.7.1, vendored hwloc 2.12.1) | Not searched | Not checked | Not checked | Data not available |
| rayon | Parallelism (also crossbeam, hashbrown fork), pure Rust | No known blocker | Not checked | Not checked | Data not available |

Additional dependencies seen: mimalloc (libmimalloc-sys) is used only on non-unix/emscripten targets in polars-ooc, so it is not used on riscv64 Linux; the related [microsoft/mimalloc#1497](https://github.com/microsoft/mimalloc/issues/1497) (riscv64gc-gnu build failure) was closed 2026-11-16. Also sha2 0.11, simdutf8 0.1.4, atoi_simd 0.18, argminmax 0.7.0 (nightly_simd feature only), fast-float2, zmij, raw-cpuid (x86 only), libc. None were searched for riscv64 issues.

Deep-dive on the critical native dependency: jemalloc is the default allocator on Linux and is a forked build (patched git revision). The gnu riscv64gc configure issue was fixed upstream, but the forked revision's riscv64 behavior and the page-size setting for riscv64 are unverified. The Python bindings `allocator` feature in polars-python is a bare `allocator = []` and does not declare a jemalloc dependency [NEEDS VERIFICATION of which crate pulls the allocator into the runtime wheel].

## 11. Known Bugs and Active Issues

No issues in pola-rs/polars matching "riscv", "riscv64", "risc-v", "riscv64 performance", "riscv64 bug" or "riscv nan floating" were found. Not fully verified [NEEDS VERIFICATION].

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [polars#27149](https://github.com/pola-rs/polars/pull/27149) | build(python): Add build for riscv64 wheels | Open, not merged, no approvals | Blocker for upstream wheels | Not a bug; adds the build |
| [python-wheels#41](https://github.com/riseproject-dev/python-wheels/issues/41) | polars-runtime riscv64 support | Open (closed and reopened 2026-10-27) | Tracking | Labels "waiting for maintainer", "wheel"; linked PR #3676 open |
| [tikv/jemallocator#118](https://github.com/tikv/jemallocator/issues/118) | Add support for riscv64gc-unknown-linux-musl | Open | Low (musl only; the PR drops musl) | Opened 2025-02-14 |
| [jemalloc#2399](https://github.com/jemalloc/jemalloc/issues/2399) | Cross build for RISCV64 on Linux | Open since 2023-03-21 | Unknown | Question about cross builds |

PR [#6245](https://github.com/pola-rs/polars/pull/6245) (maturin bump 0.13.7 to 0.14.10) matched the "riscv64" search only because the embedded maturin changelog mentions a FreeBSD riscv64 target. One source reported it as closed, another showed it merged on 2023-01-16; it is not riscv64 evidence.

Correctness bugs: none found. No riscv64 correctness or performance bug is reported in PR #27149 or python-wheels#41.

## 12. Objections and Upstream Blockers

- Stated objections: none found. The PR was converted to draft by orlp on 2026-04-02 pending setup-python#1288; no objection to riscv64 itself is recorded. Not verified: the verbatim text of the review comments from coastalwhite and luhenry [NEEDS VERIFICATION].
- Technical blockers: the earlier blocker, no riscv64 Python in setup-python manifests, was closed 2026-09-08 via the `mirror` input. setup-python maintainers said they will not name a third-party source in official docs, so the PR depends on the RISE mirror ([setup-python#1288](https://github.com/actions/setup-python/issues/1288)). Remaining: the test step must pass on riscv64, riscv64 needs pip 24.1 or newer, and the workflow depends on RISE runners.
- Organizational blockers: the RISE runners GitHub App must be enabled for pola-rs/polars; code owners ritchie46 and c-peters are requested reviewers with no approval; the PR is rebased (2026-11-20, 2026-11-24) with no maintainer reply recorded after 2026-11-20. Polars is not a RISE member.
- Acceptance probability: Data not available. No maintainer statement on riscv64 or on carrying RISE runner CI was found. The PR has been open 8 months.

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** RISE

Polars ships native Rust wheels (polars-runtime-32), so the Step 0 shortcut does not apply. Upstream CI has no riscv64 job: none of the 22 workflows on main (ab14f98, 2026-12-04) mentions riscv64, and [release-python.yml](https://github.com/pola-rs/polars/blob/main/.github/workflows/release-python.yml) targets only x86_64 and aarch64. PyPI 2.2.0 has no riscv64 wheel, and Ubuntu 26.04 has no polars package. The only riscv64 wheels come from RISE's python-wheels (polars-runtime 1.42.1, then 1.43.2), tracked in [python-wheels#41](https://github.com/riseproject-dev/python-wheels/issues/41), so the downstream floor applies. Whether those wheels carry riscv64 patches was not established, so the grade is orange and not yellow. The release is provided by RISE, not upstream. Nothing shows riscv64 is broken: the one source mention, an arch-name string in the ADBC manifest code, is incidental, and SIMD paths fall back to scalar code.

Pending work that could change the grade: open PR [pola-rs/polars#27149](https://github.com/pola-rs/polars/pull/27149), "build(python): Add build for riscv64 wheels", by threexc (Trevor Gamblin, RISE Project). It was opened 2026-04-01, marked ready for review 2026-11-10, and last rebased 2026-11-24. It adds a linux-riscv64 wheel build (target riscv64gc-unknown-linux-gnu) on a RISE native runner (label ubuntu-24.04-riscv), using setup-python v7.1.0 with the RISE python-versions mirror. It is not merged and has no approvals; code owners ritchie46 and c-peters are requested reviewers. The PR only builds wheels in the dispatch-only release workflow, and the existing Test wheel step would run on the riscv64 runner. If it merges, it would give upstream-published riscv64 wheels and could move Polars toward green once the test and release steps are confirmed on riscv64. Until then it is not upstream CI, which is why the color stays orange. The earlier blocker, actions/setup-python#1288, closed 2026-09-08 via the mirror input. RISE python-wheels#41 remains open (closed and reopened 2026-10-27). Polars is not a RISE member.

Evidence limits: PR comments and CI checks are not verified, and the dependency graph is not available. The Debian, Fedora and Arch riscv64 checks are not confirmed negatives: Arch riscv64 is not checked properly, Fedora is not checked, and Debian shows no source package named polars (single source). The polars-runtime-64 and polars-runtime-compat wheels were not checked.

## 14. Investment Analysis

RISE has already done: built polars-runtime riscv64 wheels in python-wheels (1.42.1, then 1.43.2), authored upstream PR #27149, and unblocked setup-python via the `mirror` input and the python-versions manifest. These items are not sized below. Person-week figures are the author's estimates, not sourced.

### 14.1 Functional Enablement

Remaining: get PR #27149 reviewed and merged, confirm the Test wheel step passes on riscv64, confirm the pinned nightly Rust and jemalloc fork build on riscv64gc, and verify the polars-runtime-64 and polars-runtime-compat packages. Establish whether RISE's wheels carry local patches.

### 14.2 Performance Optimization

Not sized as a priority: no benchmark data and no known performance bug. Candidate work after baselines exist: RVV or Zbc/Zvbc for the clmul and filter paths, which currently fall back to scalar. Measure first.

### 14.3 CI/CD Infrastructure

Enable the RISE runners GitHub App for pola-rs/polars and add riscv64 test jobs on push or pull request, since PR #27149 only touches the dispatch-only release workflow. Add a riscv64 branch to the Makefile if tuning flags are wanted.

### 14.4 Ecosystem Enablement

Data not available for dependent Polars plugin packages. Dependency checks for pyo3, zstd, lz4, blake3, simd-json, hwloc and others remain to be done.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Drive PR #27149 to merge, address maintainer review | 2 | RISE with Polars maintainers | Critical |
| Functional | Verify polars-runtime-64 and -compat riscv64 wheels, and jemalloc fork on riscv64 | 2 | RISE | High |
| CI/CD | Add riscv64 test CI on RISE runners (push/PR) | 2 | RISE with Polars maintainers | High |
| Functional | Run the Polars Python and Rust test suites on riscv64 hardware and triage failures | 3 | RISE / investor | High |
| Performance | Baseline benchmarks vs arm64 and amd64 | 2 | Investor | Medium |
| Performance | RVV/Zbc implementations for clmul, filter | 6 | Investor | Low |
| Ecosystem | Audit dependency riscv64 status (zstd, lz4, blake3, simd-json, hwloc, pyo3) | 1 | RISE | Medium |

## 15. References

- [pola-rs/polars repository](https://github.com/pola-rs/polars)
- [Polars homepage](https://pola.rs/)
- [PR #27149: build(python): Add build for riscv64 wheels](https://github.com/pola-rs/polars/pull/27149)
- [PR #6245: bump maturin from 0.13.7 to 0.14.10](https://github.com/pola-rs/polars/pull/6245)
- [release-python.yml](https://github.com/pola-rs/polars/blob/main/.github/workflows/release-python.yml)
- [CODEOWNERS](https://github.com/pola-rs/polars/blob/main/.github/CODEOWNERS)
- [Polars README](https://github.com/pola-rs/polars/blob/main/README.md)
- [riseproject-dev/python-wheels#41](https://github.com/riseproject-dev/python-wheels/issues/41)
- [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels)
- [riseproject-dev/python-versions](https://github.com/riseproject-dev/python-versions)
- [actions/setup-python#1288](https://github.com/actions/setup-python/issues/1288)
- [mypyc/ast_serialize#64](https://github.com/mypyc/ast_serialize/issues/64)
- [tikv/jemallocator#118](https://github.com/tikv/jemallocator/issues/118)
- [jemalloc/jemalloc#2399](https://github.com/jemalloc/jemalloc/issues/2399)
- [microsoft/mimalloc#1497](https://github.com/microsoft/mimalloc/issues/1497)
- [PyPI polars](https://pypi.org/project/polars/)
- [RISE wheel builder (legacy)](https://riseproject.gitlab.io/python/wheel_builder/)
- [RISE members](https://riseproject.dev/members/)
- [RISE: Python now officially supports RISC-V](https://riseproject.dev/2026/08/24/python-now-officially-supports-risc-v/)
- [RISE: Python on RISC-V, 1500 packages and counting](https://riseproject.dev/2026/11/23/python-on-risc-v-1500-packages-and-counting/)
- [RISE: Announcing the RISE RISC-V runners](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/)
- [Ubuntu package search, resolute](https://packages.ubuntu.com/search?keywords=Polars&suite=resolute&searchon=names&section=all)
