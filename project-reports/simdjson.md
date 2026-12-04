---
title: simdjson
parent: Project Reports
color: blue
dependencies:
  - name: CMake
    relation: build-dependency
    criticality: critical
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: LLVM
    relation: build-dependency
    criticality: optional
  - name: QEMU
    relation: test-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="simdjson" %}

# simdjson

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** blue<br/>
**Optimization level:** partial<br/>
**Scope:** RISC-V (riscv64/linux) support status for simdjson<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

simdjson is a C++ JSON parser and builder that uses SIMD instructions for stage 1 structural classification, UTF-8 validation, minification and number/string parsing. Repository: [simdjson/simdjson](https://github.com/simdjson/simdjson); homepage: [simdjson.org](https://simdjson.org/). Licence: dual Apache-2.0 or MIT, at the user's choice (README.md lines 301-304 in the cloned tree). The core library has no runtime third-party dependencies; it embeds its own fast_float-derived number parser (`include/simdjson/internal/fast_float.h`). Per-architecture kernels exist for haswell, westmere, icelake, arm64, ppc64, lsx, lasx, rvv-vls and fallback.

Governance: a GitHub "simdjson" organization project with benevolent-maintainer governance. No foundation (LF, CNCF, Apache or similar) is mentioned in simdjson.org, README.md, CONTRIBUTING.md or AUTHORS. AUTHORS lists copyright holders Daniel Lemire, Geoff Langdale and John Keiser. No MAINTAINERS, OWNERS, CODEOWNERS, SUPPORT.md or PLATFORMS.md file exists at the repo root.

Corporate sponsors: none declared in repo files. Top committers in the commit history reviewed (about 2000 commits, not the full history): Daniel Lemire (about 1,600 across three emails, author of nearly all of the last 30 commits from 2026-11-22 to 2026-12-03), John Keiser (about 784), Paul Dreik (61), Francisco Geiman Thiesen (46). Employers were not verified from the repo. [NEEDS VERIFICATION]

Community stance on new ports: open in practice, with no written policy. External contributors landed the rvv-vls backend (Olaf Bernstein, PR [#2593](https://github.com/simdjson/simdjson/pull/2593)) and the LoongArch lsx/lasx directories exist; Lemire merges and follows up within days. The repo carries AI_USAGE_POLICY.md and AGENTS.md (contents not verified). RISE Project: simdjson is not mentioned on [riseproject.dev](https://riseproject.dev), and no RISE member-list evidence ties the project to RISE.

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2022-07-14 | Issue #1868 "RISC-V 64 - Vector Support" opened by kassane; Lemire suggests starting with UTF-8 validation | [#1868](https://github.com/simdjson/simdjson/issues/1868) |
| 2023-11-29/30 | PR #2088 "Make simdjson riscv64 aware" (luhenry) merged by jkeiser; adds riscv64.yml and detection; no SIMD kernel, so riscv64 ran the fallback; first release v3.6.1 | [#2088](https://github.com/simdjson/simdjson/pull/2088) |
| 2025-08-21 | Issue #2423 proposes an RVV backend (SaberAlterr); Lemire welcomes a PR; camel-cdr reports a fast scalable minify | [#2423](https://github.com/simdjson/simdjson/issues/2423) |
| 2025-09-02 to 09-26 | PRs #2430, #2455, #2469, #2472 merged into the `riscv_develop` branch (not master); #2468 closed unmerged | [#2430](https://github.com/simdjson/simdjson/pull/2430), [#2472](https://github.com/simdjson/simdjson/pull/2472) |
| 2025-09-14 | Draft PR #2442 (Lemire) tracks riscv_develop; camel-cdr proposes rvv-vls and rvv-vla designs | [#2442](https://github.com/simdjson/simdjson/pull/2442) |
| 2026-01-21 | PR #2593 merged: rvv-vls backend (commit db93de2); first release v4.3.0 (tag 2026-02-18) | [#2593](https://github.com/simdjson/simdjson/pull/2593) |
| 2026-02-03 | #2442 and #2583 closed unmerged; work had landed via #2593 | [#2583](https://github.com/simdjson/simdjson/pull/2583) |
| 2026-02-28 | PR #2617 RVV find_next_json_quotable_character merged (v4.4.0) | [#2617](https://github.com/simdjson/simdjson/pull/2617) |
| 2026-03-20 | PR #2637 fixes riscv64 compilation without RVV (v4.4.2) | [#2637](https://github.com/simdjson/simdjson/pull/2637) |
| 2026-05-18 | Commit 7732480b "we need to require rvv for the risc64 kernel" | [7732480b](https://github.com/simdjson/simdjson/commit/7732480b) |
| 2026-05-25 | Commit d3d99b8f omits ondemand_cacheline under riscv64 | [d3d99b8f](https://github.com/simdjson/simdjson/commit/d3d99b8f) |
| 2026-11-03 to 11-10 | PRs #3028, #3033, #3035, #3036, #3049 fix and complete rvv-vls simd operations (v5.2.0) | [#3028](https://github.com/simdjson/simdjson/pull/3028) |
| 2026-12-03 | PR #3167 fixes C++11 builds at VLEN256 (v5.4.0) | [#3167](https://github.com/simdjson/simdjson/pull/3167) |

Key contributors: Ludovic Henry (riscv64 awareness, 2023), SaberAlterr (initial RVV scaffolding, 2025), Olaf Bernstein / camel-cdr (rvv-vls), Sudhanshu Shukla / Sudhanshu-S3 (#2617), Levi Zim / kxxt (#2637), Hrushikesh Ramilla (#3028-#3049), Daniel Lemire (maintainer). Organizational affiliations were not stated in the sources. [NEEDS VERIFICATION]

Fully upstream: yes. The rvv-vls backend is on master and shipped in tagged releases from v4.3.0. The `riscv_develop` branch work was superseded rather than merged.

## 3. Upstream Support Tier

No formal tier or platform-support policy exists (no PLATFORMS.md, SUPPORT.md or docs/platforms; CONTRIBUTING.md has nothing on platforms). Support is implicit: each kernel is built in CI. RISC-V CI runs on every push and pull request to master with no path filters and no schedule; upstream ships source only.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Accelerated kernel | haswell, westmere, icelake | arm64 | rvv-vls (compile-time only) |
| Runtime dispatch | Yes (README states a CPU-tailored parser is selected at runtime) | Yes | No, compile-time selection |
| CI | Data not available | Data not available | 6 workflows, QEMU only |
| Official binaries | Source only | Source only | Source only |

Data not available: amd64 and arm64 CI details.

## 4. Technical Architecture and RISC-V-Specific Subsystems

No assembly files exist (`find -iname '*.S'` returned nothing), no JIT, and no arch/riscv directory. The RISC-V code is the "rvv-vls" kernel written with RVV 1.0 intrinsics. Clone: HEAD 63f98b70 (2026-12-03).

| Component | Files | Status |
|---|---|---|
| Stage 1/stage 2 glue, classify (vrgather table lookup), is_ascii, minify, validate_utf8, parse_string | `src/rvv-vls.cpp` (136 lines) | Complete, no TODO/stub markers |
| simd8/simd8x64 wrappers over vuint8m1_t, vint8m1_t, vbool8_t with `riscv_rvv_vector_bits` | `include/simdjson/rvv-vls/simd.h` (389 lines) | Complete, VLEN 128/256/512 |
| Bitmask conversion | `rvv-vls/bitmask.h` | RVV |
| Bit manipulation | `rvv-vls/bitmanipulation.h` | Scalar builtins (ctz/clz/popcount); compile to Zbb when enabled |
| Number parsing | `rvv-vls/numberparsing_defs.h` | memcpy if `__riscv_misaligned_fast`, else RVV vle8; `__uint128_t` multiplication |
| String escaping | `internal/json_escape.h` (escape_rvv) | RVV with runtime-VL intrinsics; selected when RVV is present |
| UTF-8 lookup | `generic/stage1/utf8_lookup4_algorithm.h:122` | Alternate path for rvv-vls with fixed vlen >= 512 |
| 128-bit multiply fast path | `internal/fast_float.h:262,267` | Scalar, riscv xlen 64 and 32 |

Detection (`include/simdjson/portability.h`, lines ~46-60): `SIMDJSON_IS_RISCV64` when `__riscv` and `__riscv_xlen == 64`; `SIMDJSON_HAS_RVV_INTRINSICS` needs `__riscv_v_intrinsic >= 11000`; `SIMDJSON_IS_RVV` needs `__riscv_vector`, min VLEN >= 128, ELEN >= 64; `SIMDJSON_IS_RVV_VLS` needs `__riscv_v_fixed_vlen` in 128-512. `src/internal/isadetection.h` sets RVV_VLS at compile time only; there is no hwprobe or auxv runtime probing. In `implementation_detection.h`, the plain "rvv" implementation id 9 and `instruction_set.h` RVV = 0x80000 are commented out, so no vector-length-agnostic backend exists.

ISA extensions: RVV 1.0; Zvl128b/256b/512b appear in CI flags. Zba/Zbb/Zbc appear in CI flags; Zbc only gates an include of `<riscv_bitmanip.h>`, and Zba/Zbb are not referenced in source (only compiler codegen benefits). Zvbb appears only in CI flags, with no source references.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| SIMD classify/UTF-8/minify | AVX2/AVX-512/SSE4.2 | NEON | RVV 1.0 fixed-VLEN intrinsics |
| Runtime CPU dispatch | Yes | Yes | No |
| Number parsing | SWAR/SIMD | SWAR/SIMD | SWAR with RVV load |
| Assembly/JIT | None | None | None |

Data not available: amd64 and arm64 per-component details.

## 5. Build System, Cross-Compilation, and Toolchain

There is no riscv64 build document and no Dockerfile (no matches found). Authoritative sources are `cmake/toolchains-ci/riscv64-linux-gnu.cmake` (sets `CMAKE_SYSTEM_NAME Linux`, `CMAKE_SYSTEM_PROCESSOR riscv64`, `CMAKE_CROSSCOMPILING_EMULATOR "qemu-riscv64-static"`; no compiler is set) and the six workflows. General prerequisites (README.md:99): g++ >= 7 or clang++ >= 6, 64-bit system; `cmake_minimum_required(VERSION 3.14)`.

Native (QEMU-emulated userland), fallback kernel only, from riscv64.yml:

```
apt-get install -y cmake make g++
cmake -DCMAKE_BUILD_TYPE=Release -DSIMDJSON_DEVELOPER_MODE=ON -DSIMDJSON_COMPETITION=OFF -B build
cmake --build build -j=2
ctest --output-on-failure --test-dir build -E ondemand_cacheline
```

RVV-VLS fast path, GCC 14, VLEN 256, from rvv-256-gcc-14.yml:

```
CC=riscv64-linux-gnu-gcc-14 CXX=riscv64-linux-gnu-g++-14 CFLAGS="-march=rv64gcv_zvl256b -mrvv-vector-bits=zvl" CXXFLAGS="${CFLAGS}" \
cmake --toolchain=cmake/toolchains-ci/riscv64-linux-gnu.cmake -DSIMDJSON_DEVELOPER_MODE=ON -B build-vls
cmake --build build-vls/ -j$(nproc) --config Release
QEMU_LD_PREFIX=/usr/riscv64-linux-gnu QEMU_CPU="rv64,v=on,zvbb=on,vlen=256,rvv_ta_all_1s=on,rvv_ma_all_1s=on" ctest --timeout 1800 --output-on-failure --test-dir build-vls -j $(nproc)
```

Clang variants use `--target=riscv64-linux-gnu` with `-march=rv64gcv_zvl<N>b[_zba_zbb_zbc] -mrvv-vector-bits=zvl`.

Toolchain versions: CI evidence covers GCC 14 (RVV and VLS), Clang 17 (build only), 18, 19 and 20, and Ubuntu's GCC for the fallback-only native job (the title says GCC 11 but nothing pins it). The source requires RVV intrinsics API >= 0.11 (`__riscv_v_intrinsic >= 11000`). The repo states no explicit riscv64 compiler minimum. That GCC 14 is needed for `-mrvv-vector-bits` is not stated in the repo and is not otherwise sourced. [NEEDS VERIFICATION] QEMU: CI uses Ubuntu 24.04 qemu-user-static; the version is not pinned.

Constraints and known build issues:
- A binary must be built for the exact hardware VLEN; runtime dispatch is impossible in a single-translation-unit (amalgamated) build ([#2593](https://github.com/simdjson/simdjson/pull/2593)).
- Without `-mrvv-vector-bits=zvl`, `SIMDJSON_IS_RVV_VLS` is false and the fallback kernel is used.
- `cmake/implementation-flags.cmake` accepts only "fallback westmere haswell icelake arm64 ppc64" for SIMDJSON_IMPLEMENTATION; rvv_vls, lsx and lasx cannot be named there. doc/implementation-selection.md does not list RVV_VLS, though the macro `SIMDJSON_IMPLEMENTATION_RVV_VLS` exists.
- #2617 broke Node.js builds on riscv64 with `-march=rv64gc` because it tested only compiler intrinsic support, not enabled RVV; fixed by [#2637](https://github.com/simdjson/simdjson/pull/2637) (`__riscv_vector` check; `__riscv_v_intrinsic` is defined even when vector is disabled).
- #2593 cross-compile linker error (libyyjson.a built for x64) was resolved by disabling `simdjson_force_implementation_error` under `CMAKE_CROSSCOMPILING_EMULATOR`.
- Docs for RISC-V in doc/implementation-selection.md and HACKING.md were deferred to a later PR; only HACKING.md:202 mentions rvv (amalgamate.py IMPLEMENTATIONS).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Stage 1 SIMD | Yes | Yes | Yes (rvv-vls, fixed VLEN) |
| UTF-8 validation SIMD | Yes | Yes | Yes |
| Minify | Yes | Yes | Yes |
| String builder escape check | Yes | Yes | Yes ([#2617](https://github.com/simdjson/simdjson/pull/2617)) |
| On Demand and builder APIs | Yes | Yes | Yes (rvv-vls/ondemand.h, builder.h) |
| Runtime dispatch | Yes | Yes | No |
| Vector-length-agnostic backend | n/a | SVE/SVE2 requested in [#2683](https://github.com/simdjson/simdjson/issues/2683) (open) | Planned, not present |

Data not available: a full amd64/arm64 feature matrix.

Functional gaps: no single binary runs optimized across different VLENs. VLEN above 512 is not supported by rvv-vls (portability.h caps at 512); CI includes a VLEN=1024 job built with `-march=rv64gcv_zvbb` and no VLS flags, which likely uses the fallback kernel. Not verified: whether that job selects rvv_vls. [NEEDS VERIFICATION]

Performance gaps: the only published numbers are from [PR #2593](https://github.com/simdjson/simdjson/pull/2593) (SpacemiT X60, VLEN 256, clang-19, `-march=rv64gcv_zba_zbb_zbs_zbc_zicond_zvl256b -mrvv-vector-bits=zvl`, bench_ondemand), fallback versus rvv_vls:

| Benchmark | Fallback | rvv_vls | Speedup (derived) |
|---|---|---|---|
| json2msgpack | 7.93 ms | 3.38 ms | 2.3x |
| partial_tweets | 5.39 ms | 1.86 ms | 2.9x |
| distinct_user_id | 5.19 ms | 1.77 ms | 2.9x |
| find_tweet | 4.62 ms | 1.22 ms | 3.8x |
| top_tweet | 5.22 ms | 1.77 ms | 2.9x |
| kostya | 1173.5 ms | 485.5 ms | 2.4x |
| large_random | 711.7 ms | 390.6 ms | 1.8x |

Throughput quoted on the PR page: json2msgpack about 0.08 to 0.19 GB/s, find_tweet about 0.14 to 0.54 GB/s. [NEEDS VERIFICATION] (single source). Data not available: no riscv64 versus arm64/amd64 benchmark was found. Open tuning PRs: [#3148](https://github.com/simdjson/simdjson/pull/3148), [#3149](https://github.com/simdjson/simdjson/pull/3149), [#3150](https://github.com/simdjson/simdjson/pull/3150) (draft, openEuler riscv64 VLEN=128, Clang 20.1.8; median gain only +3.3% on escape_utf8-16k, other inputs flat or negative; "no current-base native RVV speedup claimed").

Security hardening gaps: Data not available: riscv64-specific hardening issues beyond the riscv/rvv terms.

NaN / floating-point: no issues matching "riscv nan floating" exist in the issue tracker. No RISC-V floating-point semantics issue was found. The code is integer/byte RVV only (no `vfloat32m1_t` occurrences).

## 7. CI/CD Infrastructure

Six riscv-related workflows exist in `.github/workflows` (of 51), read in full from a clone at HEAD 63f98b70. All trigger on push and pull_request to master, with cancel-in-progress concurrency, no schedule and no workflow_dispatch. All are emulated on x86 GitHub-hosted runners; no native riscv64 and no self-hosted runner appears. Not verified: run history and pass/fail status.

| Workflow | Runner | Method | Coverage |
|---|---|---|---|
| riscv64.yml (title "GCC 11") | ubuntu-latest | `uraimo/run-on-arch-action@v3`, riscv64 userland under QEMU | Build and ctest (excluding ondemand_cacheline); default flags, fallback kernel |
| rvv-128-clang-17.yml | ubuntu-24.04 | Cross-compile, qemu-user-static | Build only, no test step |
| rvv-128-clang-20.yml | ubuntu-24.04 | Cross-compile, qemu-user-static | Build and ctest at vlen=128; VLS build and ctest (zvl128b); VLS VLEN=256 C++11 build of the simdjson target only |
| rvv-256-gcc-14.yml | ubuntu-24.04 | Cross GCC 14 | Build and ctest at vlen=256 (zvbb); VLS build and ctest |
| rvv-512-clang-19.yml | ubuntu-24.04 | Cross clang-19 | Build and ctest at vlen=512; VLS build and ctest |
| rvv-1024-clang-18.yml | ubuntu-24.04 | Cross clang-18 | Build and ctest at vlen=1024 (zvbb); no VLS build |

Every job except rvv-128-clang-17 runs tests. The ctest timeout is 1800 s. QEMU_CPU sets `rvv_ta_all_1s=on,rvv_ma_all_1s=on` (stresses tail/mask-agnostic behaviour).
RISE runners: no evidence simdjson uses them. The [RISE RISC-V Runners announcement](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/) exists, but simdjson's workflows do not reference them. Real-hardware testing: PR #2593 benchmarks and tests were run on a SpacemiT X60 by the author, outside CI.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| CI exists | Not examined | Not examined | Yes, 6 workflows |
| Hardware | Not examined | Not examined | QEMU only, x86 hosts |
| Gating | Not examined | Not examined | Every push/PR to master |

## 8. Distribution and Release Status

- Upstream: source only. GitHub release assets were not listed; latest tag via `git ls-remote` is v5.4.0 (2026-12-03). [NEEDS VERIFICATION] that no binaries are attached to releases.
- Ubuntu 26.04 (resolute, universe): libsimdjson29 and libsimdjson-dev 4.2.4-1 with riscv64 present ([search](https://packages.ubuntu.com/search?keywords=simdjson&suite=resolute&searchon=names&section=all)). This predates rvv-vls (first in v4.3.0), so it ships the fallback kernel.
- Arch riscv64: Levi Zim added the #2637 patch to archriscv-packages for simdjson 4.4.0-1 and 4.4.1-1 (per the PR page; not otherwise verified). [NEEDS VERIFICATION]
- Debian: packaging of 4.3.1 carries `cmake/toolchains-ci/riscv64-linux-gnu.cmake` (details not verified). [NEEDS VERIFICATION] Homebrew merged simdjson 4.3.0 and 4.4.2 updates (core PR [#268291](https://github.com/Homebrew/homebrew-core/pull/268291) for 4.3.0); riscv64 relevance not verified.
- PyPI: no project named "simdjson". The Python binding pysimdjson 8.0.0 has 55 wheels plus an sdist and none is riscv64 (0 filename matches). The RISE GitLab wheel index lists only the pysimdjson 8.0.0 sdist. The RISE [python-wheels](https://github.com/riseproject-dev/python-wheels) repo packages pysimdjson 7.0.2 riscv64 wheels (manylinux_2_39_riscv64, cp312 and cp313 filenames seen; release tag pysimdjson-v7.0.2-20260908115554), but pysimdjson vendors simdjson 3.12.3 (per RISE patch), which predates the RVV backend. The two sources on pysimdjson (PyPI 8.0.0 no riscv64 wheel; RISE 7.0.2 riscv64 wheel) are consistent: the wheels exist only in RISE's repo.
- Fedora, Alpine, FreeBSD, vcpkg, conan, MSYS2 are listed as packaging channels on simdjson.org; their riscv64 status is not verified.

What a user must do: for a working binary, install the distro package (fallback kernel), or build from source with `-march=rv64gcv_zvl<128|256|512>b -mrvv-vector-bits=zvl` matching the target's VLEN to get the vector kernel.

## 9. Dependencies

The core library has no runtime third-party dependencies. riscv64 build, test and release status for the toolchain entries below is marked where not verified.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| CMake | build-dependency (critical); `cmake_minimum_required(VERSION 3.14)`; installed from apt in all riscv64 CI jobs | Used in CI under QEMU (workflows) | Used to drive ctest in CI | Data not available: Ubuntu riscv64 package status | Data not available |
| GCC | build-dependency (critical); GCC 14 cross in rvv-256-gcc-14; Ubuntu g++ in riscv64.yml | CI-verified GCC 14 (VLS) | CI runs ctest | Data not available | Data not available |
| LLVM | build-dependency (optional); clang 17-20 in CI | CI-verified clang 17 (build only), 18, 19, 20 | CI runs ctest for 18, 19, 20 | Data not available | Data not available |
| QEMU | test-dependency (optional); qemu-user-static from Ubuntu 24.04 | n/a | Used to run all riscv64 CI tests (vlen 128/256/512/1024) | Data not available | Data not available |

Fetched-at-configure-time dependencies (CPM, `dependencies/CMakeLists.txt`; optional, for benchmarks, competition and tests). The Ubuntu column comes from Launchpad package listings:

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| google/benchmark v1.9.5 | benchmark framework | libbenchmark-dev 1.9.1-1build1 in resolute riscv64 | Not verified | Ubuntu package | No riscv64 issues found; [project report](https://github.com/riseproject-dev/sw-ecosystem/blob/main/project-reports/benchmark.md) rated yellow |
| nlohmann/json v3.12.0 | competitor library | nlohmann-json3-dev in resolute (header-only) | Not verified | Ubuntu package | Closed [#4863](https://github.com/nlohmann/json/issues/4863) cross-compilation issue, not riscv64-blocking |
| Tencent/rapidjson (commit 805d7ed) | competitor library | rapidjson-dev 1.1.0+dfsg2-7.6ubuntu1 | Not verified | Ubuntu package (old 1.1.0) | Open [#1968](https://github.com/Tencent/rapidjson/issues/1968) "Does it support to be built in riscv64 linux?" (not read in full); simdjson disables rapidjson with GCC 14+ |
| ibireme/yyjson (commit c385651) | competitor library | libyyjson-dev 0.12.0+ds-1 | Not verified | Ubuntu package | No riscv64 issues found |
| chadaustin/sajson (commit 2dcfd35) | competitor library | Not verified (Ubuntu not queried) | Not verified | Not verified | No riscv64 issues found |
| boostorg/json (commit ee8d72d, optional) | competitor library | libboost-json-dev 1.90.0.1ubuntu3 | Not verified | Ubuntu package | No riscv64 issues found |
| lemire/counters v3.1.0 | benchmark counters, header-only | Not verified | Not verified | Not verified | Issue search not run |
| simdjson/simdjson-data | test data | n/a | n/a | n/a | n/a |
| googletest | unit tests | Not checked | Not checked | Not checked | Not checked |

Related, not dependencies: fast_float (simdjson embeds a fork) and simdutf (libsimdutf-dev 8.0.0-1 in resolute riscv64). No critical runtime dependency blocks riscv64. The dependency issue search covered only the term "riscv64" with `is:issue`.

## 11. Known Bugs and Active Issues

No open issue matches riscv, rvv or nan/floating in the simdjson tracker. The query "riscv is:issue" matches only #1868 and #2423 (both closed). Not verified: the open issue list may be incomplete. [NEEDS VERIFICATION]

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#3028](https://github.com/simdjson/simdjson/pull/3028) | rvv-vls: fix inverted bit_andnot, implement simd8<bool>::any() | Merged 2026-11-03 (v5.2.0) | High (correctness) | See below |
| [#3033](https://github.com/simdjson/simdjson/pull/3033), [#3035](https://github.com/simdjson/simdjson/pull/3035) | rvv-vls simd8<bool>::operator==, simd8<uint8_t> min_val/max_val | Merged 2026-11-04 (v5.2.0) | Medium | Missing operations; details not verified |
| [#2637](https://github.com/simdjson/simdjson/pull/2637) | Fix RISC-V compilation without RVV | Merged 2026-03-20 (v4.4.2) | High (build break) | Broke Node.js riscv64 builds with `-march=rv64gcv`-less flags |
| [#3167](https://github.com/simdjson/simdjson/pull/3167) | rvv: fix C++11 builds at VLEN256 | Merged 2026-12-03 (v5.4.0) | Medium | Supersedes closed #3151 |
| [#3148](https://github.com/simdjson/simdjson/pull/3148), [#3149](https://github.com/simdjson/simdjson/pull/3149), [#3150](https://github.com/simdjson/simdjson/pull/3150) | RVV performance tuning at VLEN128 / long ASCII strings | Open (#3150 draft, AI-assisted) | Low | Not bugs |
| [#2826](https://github.com/simdjson/simdjson/pull/2826) | Simplify and deduplicate backslash_and_quote across kernels | Open | Low | Cross-arch cleanup |
| [#2683](https://github.com/simdjson/simdjson/issues/2683) | Arm SVE/SVE2 support | Open | n/a | Arm topic; matched "risc-v" text only |

Correctness bug: #3028 fixed `bit_andnot` in rvv-vls computing `other & ~*this` instead of `*this & ~other`, in the simd8<bool> version, the simd8<uint8_t> zvbb version and the fallback path; other backends were correct. The backend shipped with this inversion since January 2026 (v4.3.0 through v5.1.x by tag arithmetic: fix first in v5.2.0). The PR author tested only locally with MSVC; no RISC-V hardware was named. Whether the inversion affected parse output was not determined. [NEEDS VERIFICATION]

Untested paths: #2617 was built only on x86_64 and its author noted the RVV path "needs RISC-V hardware or CI to verify"; it has since been exercised by QEMU CI.

## 12. Objections and Upstream Blockers

- Stated objections: in #2088 jkeiser said a partial implementation should not be added; Lemire agreed riscv64 would run on the fallback until an accelerated kernel was written. No objection to RVV work itself was found; Lemire invited and approved it.
- Technical blockers: sizeless RVV types cannot be placed in structs, forcing the `riscv_rvv_vector_bits` / `-mrvv-vector-bits` approach ([#2442](https://github.com/simdjson/simdjson/pull/2442)); runtime dispatch is impossible with a single translation unit and current toolchains; a vector-length-agnostic backend needs a new backend that bypasses the generic infrastructure ([#2593](https://github.com/simdjson/simdjson/pull/2593)); a future compiler switch might let fixed-length RVV code run on larger VLENs (not available today).
- Organizational blockers: single primary maintainer; no hardware CI; RVV maintenance depends on a few external contributors. Contribution of #2583 was abandoned by its author (stated by email, per the PR page).
- Acceptance probability: for further RVV work, high based on the observed record (rvv-vls merged within 3 days of opening; fixes merged within days). For a runtime-dispatch backend, depends on toolchain support; no maintainer objection found.

## 13. Readiness Assessment

- **Color:** blue
- **Release provider:** distro
- **Optimization level:** partial. The RVV 1.0 rvv-vls backend covers the whole pipeline (stage 1 classify, UTF-8 validation, minify, stage 2 glue, number parsing, string escaping) with 1.8x-3.8x gains on SpacemiT X60, but it is compile-time only (VLEN 128/256/512 fixed at build, no runtime VLEN or hwprobe dispatch). A default riscv64 build without `-mrvv-vector-bits=zvl` uses the scalar fallback, and no vector-length-agnostic rvv backend exists yet.

Justification: upstream CI builds and runs the full ctest suite for riscv64 on every push and PR: [riscv64.yml](https://github.com/simdjson/simdjson/blob/master/.github/workflows/riscv64.yml) plus rvv-128/256/512/1024 QEMU workflows, with all jobs but rvv-128-clang-17 running tests. Upstream ships source only with no riscv64 artifacts, so the consumable release comes from distros (e.g. [Ubuntu 26.04 libsimdjson29/libsimdjson-dev 4.2.4-1](https://packages.ubuntu.com/search?keywords=simdjson&suite=resolute&searchon=names&section=all)); that version predates the rvv-vls backend merged in [PR #2593](https://github.com/simdjson/simdjson/pull/2593) (first in v4.3.0). Release provided by Ubuntu/Debian, not upstream. The optimization modifier (partial) does not lower blue further.

Operations lacking RISC-V implementation: runtime VLEN-agnostic kernels (id RVV = 0x80000 is commented out), runtime hardware detection, VLEN > 512. ISA extensions that would close the gap: none required beyond RVV 1.0; Zba/Zbb/Zbc/Zvbb are in CI flags but not used in source.

Pending work that could change the grade: open rvv PRs [#3148](https://github.com/simdjson/simdjson/pull/3148), [#3149](https://github.com/simdjson/simdjson/pull/3149), [#3150](https://github.com/simdjson/simdjson/pull/3150) (RVV performance tuning at VLEN128); a planned vector-length-agnostic rvv backend with runtime dispatch (not yet present); RISE has only packaged pysimdjson riscv64 wheels (python-wheels repo, pysimdjson 7.0.2, 2026-09), not native simdjson work. A riscv64 binary release from upstream (none today) or runtime dispatch would be needed to move toward green. CI is QEMU-emulated only, with no native riscv64 runner.

## 14. Investment Analysis

RISE prior work: only pysimdjson wheel packaging in [riseproject-dev/python-wheels](https://github.com/riseproject-dev/python-wheels) (including a licence patch by Ludovic Henry dated 2026-09-07, marked "To upstream" but not filed upstream). No RISE blog post mentions simdjson (42 posts reviewed), no RISE-funded project (RFP) for simdjson was found, and no RISE RVV work in simdjson. Not checked: RFP pages outside the blog sitemap. Effort figures below are engineering estimates, not sourced measurements.

### 14.1 Functional Enablement

Core riscv64 functionality is complete for the rvv-vls kernel and exercised in CI. Remaining functional gap: a distro-consumable build with the vector kernel. Distros ship the generic riscv64 build; a distro build could pass `-march=rv64gcv_zvl256b -mrvv-vector-bits=zvl` but then only runs on that VLEN hardware. Rebasing distro packages to >= 4.3.0 is the lowest-cost item.

### 14.2 Performance Optimization

A vector-length-agnostic backend with runtime dispatch is the main item (camel-cdr's "rvv-vla" design: more ILP via higher LMUL, harder to deliver, bypasses the generic scanner abstractions). Alternatives: runtime VLEN selection via hwprobe among compiled VLS variants (blocked in single-TU builds per #2593). Open tuning PRs #3148-#3150 show small or flat gains at VLEN128, suggesting the headroom there is limited; broader benchmark coverage on more silicon (only the X60 is published) is missing.

### 14.3 CI/CD Infrastructure

Add native riscv64 CI (for example [RISE RISC-V runners](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/)) alongside the QEMU matrix, and a benchmark job on real hardware. Make rvv-128-clang-17 run tests. Confirm which kernel the VLEN=1024 job exercises.

### 14.4 Ecosystem Enablement

Not applicable at the library level. Downstream: refresh the pysimdjson riscv64 wheels (vendors simdjson 3.12.3, predating RVV) and push the licence patch upstream; get distro packages to >= 4.3.0.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Distro packages (Ubuntu/Debian) moved to >= 4.3.0 with optional RVV-VLS build documentation | 1-2 | Distro maintainers / RISE | Medium |
| Functional | Document RISC-V in doc/implementation-selection.md and HACKING.md (deferred in #2593) | 1 | Upstream contributor | Low |
| Performance | Vector-length-agnostic rvv backend with runtime dispatch | 12-20 | Upstream (camel-cdr) plus funded contributor | High |
| Performance | Benchmarks on additional riscv64 silicon (VLEN 128/256/512) | 2-3 | RISE / member companies | Medium |
| CI/CD | Native riscv64 runner job and benchmark job | 1-2 | RISE | High |
| CI/CD | Run tests in rvv-128-clang-17 and verify the VLEN=1024 kernel selection | 0.5 | Upstream | Low |
| Ecosystem | Rebuild pysimdjson riscv64 wheels against current simdjson; upstream licence patch | 1-2 | RISE | Low |

## 15. References

- [simdjson repository](https://github.com/simdjson/simdjson)
- [simdjson homepage](https://simdjson.org/)
- [Issue #1868 RISC-V 64 - Vector Support](https://github.com/simdjson/simdjson/issues/1868)
- [Issue #2423 RVV optimizations proposal](https://github.com/simdjson/simdjson/issues/2423)
- [Issue #2602 find_next_json_quotable_character for RVV](https://github.com/simdjson/simdjson/issues/2602)
- [Issue #2683 Arm SVE/SVE2](https://github.com/simdjson/simdjson/issues/2683)
- [PR #2088 Make simdjson riscv64 aware](https://github.com/simdjson/simdjson/pull/2088)
- [PR #2430 RVV backend registration](https://github.com/simdjson/simdjson/pull/2430)
- [PR #2442 RISC-V Vector support (draft)](https://github.com/simdjson/simdjson/pull/2442)
- [PR #2472 128-bit fixed-width SIMD layer](https://github.com/simdjson/simdjson/pull/2472)
- [PR #2583 experimental RVV backend](https://github.com/simdjson/simdjson/pull/2583)
- [PR #2593 rvv-vls backend](https://github.com/simdjson/simdjson/pull/2593)
- [PR #2617 RVV find_next_json_quotable_character](https://github.com/simdjson/simdjson/pull/2617)
- [PR #2637 Fix RISC-V compilation without RVV](https://github.com/simdjson/simdjson/pull/2637)
- [PR #2826 backslash_and_quote deduplication](https://github.com/simdjson/simdjson/pull/2826)
- [PR #3028 rvv-vls bit_andnot fix](https://github.com/simdjson/simdjson/pull/3028)
- [PR #3033 rvv-vls simd8<bool>::operator==](https://github.com/simdjson/simdjson/pull/3033)
- [PR #3035 rvv-vls min_val and max_val](https://github.com/simdjson/simdjson/pull/3035)
- [PR #3148 rvv long ASCII string parsing](https://github.com/simdjson/simdjson/pull/3148)
- [PR #3149 rvv structural mask compression](https://github.com/simdjson/simdjson/pull/3149)
- [PR #3150 rvv two-block Stage 1 loop](https://github.com/simdjson/simdjson/pull/3150)
- [PR #3167 rvv C++11 fix at VLEN256](https://github.com/simdjson/simdjson/pull/3167)
- [Commit 7732480b](https://github.com/simdjson/simdjson/commit/7732480b)
- [Commit d3d99b8f](https://github.com/simdjson/simdjson/commit/d3d99b8f)
- [riscv64.yml workflow](https://github.com/simdjson/simdjson/blob/master/.github/workflows/riscv64.yml)
- [Ubuntu 26.04 simdjson packages](https://packages.ubuntu.com/search?keywords=simdjson&suite=resolute&searchon=names&section=all)
- [RISE python-wheels repository](https://github.com/riseproject-dev/python-wheels)
- [RISE python-wheels pysimdjson.yaml (pinned)](https://github.com/riseproject-dev/python-wheels/blob/5b84a76772801002a274d5769d07575ffc41f279/docs/packages/pysimdjson.yaml)
- [RISE python-wheels build-pysimdjson.yml (pinned)](https://github.com/riseproject-dev/python-wheels/blob/5b84a76772801002a274d5769d07575ffc41f279/.github/workflows/build-pysimdjson.yml)
- [RISE python-wheels licence patch (pinned)](https://github.com/riseproject-dev/python-wheels/blob/5b84a76772801002a274d5769d07575ffc41f279/patches/pysimdjson/7.0.2/0001-package-simdjson-s-licence-alongside-pysimdjson-s-ow.patch)
- [RISE Project](https://riseproject.dev)
- [RISE RISC-V Runners announcement](https://riseproject.dev/2026/03/24/announcing-the-rise-risc-v-runners-free-native-risc-v-ci-on-github/)
- [pysimdjson on PyPI](https://pypi.org/pypi/pysimdjson/json)
- [Homebrew core PR #268291](https://github.com/Homebrew/homebrew-core/pull/268291)
- [nlohmann/json issue #4863](https://github.com/nlohmann/json/issues/4863)
- [Tencent/rapidjson issue #1968](https://github.com/Tencent/rapidjson/issues/1968)
