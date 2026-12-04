---
title: Node.js
parent: Project Reports
color: orange
dependencies:
  - name: V8
    relation: runtime-dependency
    criticality: critical
  - name: OpenSSL
    relation: runtime-dependency
    criticality: critical
  - name: GCC
    relation: build-dependency
    criticality: critical
  - name: LLVM
    relation: build-dependency
    criticality: optional
  - name: Python
    relation: build-dependency
    criticality: critical
  - name: GYP
    relation: build-dependency
    criticality: critical
  - name: GNU make
    relation: build-dependency
    criticality: critical
  - name: zlib
    relation: runtime-dependency
    criticality: critical
  - name: libffi
    relation: runtime-dependency
    criticality: optional
  - name: Highway
    relation: runtime-dependency
    criticality: optional
  - name: llhttp
    relation: runtime-dependency
    criticality: critical
  - name: undici
    relation: runtime-dependency
    criticality: critical
  - name: libatomic
    relation: runtime-dependency
    criticality: critical
---

{% include dependency-graph.html slug="dependencies" subset="node-js" %}

# Node.js

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for Node.js<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

Node.js ([repository](https://github.com/nodejs/node), [homepage](https://nodejs.org/)) is a JavaScript runtime built on V8, with libuv, OpenSSL, llhttp, undici and other vendored dependencies under deps/. It does not use CMake. The build is `./configure` (configure.py), which runs GYP and then GNU make.

Governance and sponsors:
- Foundation: OpenJS Foundation; nodejs.org footer states copyright OpenJS Foundation and Node.js contributors.
- License: MIT. LICENSE starts "Node.js is licensed for use as follows" with "Copyright Node.js contributors". Not verified: the MIT designation itself in LICENSE [NEEDS VERIFICATION].
- Model ([GOVERNANCE.md](https://github.com/nodejs/node/blob/main/GOVERNANCE.md)): Triagers, Collaborators (commit access; 2 approvals to land, or 1 if open more than 7 days) and a Technical Steering Committee (TSC). Consensus seeking; a collaborator objection blocks a change unless the TSC votes to override.
- TSC (README.md): 18 voting members and 7 regular members. The README does not state employers. Email domains seen: IBM (richardlau, gireeshpunathil), Igalia, Bloomberg, vlt.sh (ruyadorno). No single company dominates the last 30 commits. Employer attributions beyond that were not verified.
- Supporting partners listed on nodejs.org: TuxCare, NodeSource, Cloudflare, MacStadium, HeroDevs, Microsoft, DigitalOcean, Vercel. Not verified: the full partner page.
- RISE: riseproject.dev does not name Node.js or the OpenJS Foundation as a member. Not verified: the separate members page.

Community stance on new ports: contributions to Experimental platforms are explicitly welcome per BUILDING.md; promotion needs Build WG CI infrastructure. In [#49332](https://github.com/nodejs/node/issues/49332) maintainer bnoordhuis said Tier 2 needs CI infrastructure and maintainers. In [#42251](https://github.com/nodejs/node/pull/42251) rvagg (soft -1) and targos wanted a dedicated platform team and CI first. Data not available: any stated plan or path for riscv64 to Tier 2 (not verified: the nodejs/build issue tracker).

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2021-03-22 | First port request opened, "Add riscv64 backend for node.js" (closed 2021-04-14) | [#37856](https://github.com/nodejs/node/issues/37856) |
| 2021-03-29 | First riscv64 commit 1d21a8d140, "build: add riscv64 configure", author Lu Yahan (ISCAS) | [PR #37980](https://github.com/nodejs/node/pull/37980) |
| 2021-05 to 2021-09 | Follow-ups: test fix (Andreas Schwab, SUSE), Makefile and host_arch support (Lu Yahan, Makoto Kato), V8 cherry-picks (Michael Zasso), V8 backport (Felix Yan, Arch Linux), openssl-riscv64 gypi (Lu Yahan) | Git history, commits 9d85710899, 0b27fd0856, 1d638976d5, 3b38c86109, 2d503ed3ff, 7905df180e |
| 2022-03-08 | Doc PR adding riscv64 to platform list opened (#42250 superseded by #42251) | [#42251](https://github.com/nodejs/node/pull/42251) |
| 2022-10-26 | "tools: update V8 gypfiles for RISC-V" merged; unofficial riscv64 build of v19.0.0 failed ([#45059](https://github.com/nodejs/node/issues/45059)) | commit e888855ed2 |
| 2023-08-26 | "doc: add riscv64 to list of architectures" merged | [#49284](https://github.com/nodejs/node/pull/49284) |
| 2023-09-27 | "Promote RISC-V to an official architecture" closed as not planned | [#49332](https://github.com/nodejs/node/issues/49332) |
| 2024-11-18 | "tools: fix riscv64 build failed" merged, fixing the build failure since v22 | [#52888](https://github.com/nodejs/node/pull/52888), [#52678](https://github.com/nodejs/node/issues/52678) |
| 2025-11-07 | gounthar article on native RISC-V builds added to unofficial-builds | [dev.to](https://dev.to/gounthar/building-nodejs-natively-on-risc-v-a-15-hour-journey-from-fork-to-release-5eap) |
| 2026-02-10 | riscv64 row (Experimental) merged into BUILDING.md platform table | [#42251](https://github.com/nodejs/node/pull/42251) |
| 2026-04-10 | GCC >= 14 requirement for native riscv64 builds documented | PR #62607 |
| 2026-07-01 | Maglev enabled for riscv64 | PR #62605 |
| 2026-07-10 | OpenSSL asm enabled for riscv64 | PR #62606 |
| 2026-09-03 | Correct default flags for riscv64; dockit skipped on riscv64 | PRs #65708, #62251 |
| 2026-11-19 | v24.x V8 cherry-pick fixing the Sparkplug segfault landed | [PR #67430](https://github.com/nodejs/node/pull/67430) |

Key contributors: Lu Yahan (ISCAS, original port and #42251 author), kxxt (Member, riscv64 backports, @nodejs/platform-riscv64), sxa (Member, merged #42251, reports and triage), gounthar (unofficial-builds riscv64 work), HougeLangley (testing on SpacemiT K3), Andreas Schwab (SUSE), Felix Yan (Arch Linux). Employers beyond ISCAS, SUSE and Arch were not verified.

Fully upstream: yes. The riscv64 build, V8 backend, OpenSSL config and FFI trampoline are in the nodejs/node tree. No separate riscv64 fork is required, although a v8-riscv/node fork exists for a v18.16.0 cross-build guide ([wiki](https://github.com/v8-riscv/node/wiki)).

## 3. Upstream Support Tier

Policy ([BUILDING.md](https://github.com/nodejs/node/blob/main/BUILDING.md)):
- Tier 1: majority of users; full test coverage by the Build WG; failures block releases.
- Tier 2: smaller segments; full test coverage; failures block releases; infrastructure issues may delay binaries.
- Experimental: may not compile or pass tests; no releases; failures do not block; contributions welcome.

riscv64 row (BUILDING.md line 123): GNU/Linux riscv64, kernel >= 5.19, glibc >= 2.36, Experimental, GCC >= 14 or Clang >= 19 for native builds. Open PR [#61760](https://github.com/nodejs/node/pull/61760) proposes correcting the minimums to kernel >= 4.15 and glibc >= 2.27 after reviewer RevySR noted the merged values looked wrong.

Evidence:
- CI: a case-insensitive grep for "riscv", "risc-v" and "qemu" across all 47 files in .github/workflows (commit 0c5be9dfd6cd) and the rest of .github found no match. The external Jenkins CI (ci.nodejs.org) was not checked.
- Release blocking: no, by Experimental definition.
- Official binaries: none. The official binary table in BUILDING.md has no linux-riscv64 entry. The six latest entries of the [nodejs.org dist index](https://nodejs.org/dist/index.json) list no riscv file (only those six entries were checked).

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Tier | Tier 1 | Tier 1 (Linux) | Experimental |
| Release blocking | Yes | Yes | No |
| GitHub Actions CI | Yes (test-linux and others) | Data not available: arm64 workflows were not enumerated | None found |
| Official binaries | Yes | Yes (linux-arm64) | No |

## 4. Technical Architecture and RISC-V-Specific Subsystems

Node's own riscv64 code and vendored riscv64 code both exist; there is no top-level arch/riscv directory. Line counts are from a sparse clone at main HEAD 0c5be9dfd6cd.

| Component | riscv64 implementation | ISA extensions | Quality |
|---|---|---|---|
| V8 TurboFan, builtins, baseline, regexp, Liftoff, deoptimizer (deps/v8/src/*/riscv) | Present, about 77.7k lines in riscv directories, plus hooks in about 100 other files | IMAFDC, Zba/Zbb/Zbs/Zbc, V, Zfh, Zfa, Zicond, Zicsr, Zifencei, Zimop | Hand-written port; active regressions (Section 11) |
| V8 Maglev (src/maglev/riscv, 4140 lines) | Present; enabled for riscv64 by PR #62605 and configure.py line 58 | Base plus V | Newly enabled 2026-07 |
| V8 simulator and disassembler | Present (simulator-riscv.cc 9998 lines) | RVV supported in assembler and simulator | Not used on hardware |
| Node FFI trampoline (src/ffi/platforms/riscv64.cc, 93 lines) | Present; hand-encoded RV64I (addi, ld, auipc, jalr); 7 GP and 8 FP args; LP64D | RV64I only | Complete, scalar |
| OpenSSL (deps/openssl) | Perl asm sources and pre-generated .S in config/archs/linux64-riscv64 | Zbb, Zkn, Zvk* vector crypto sources exist in OpenSSL | Pre-generated subset only: riscv64-mont, ecp_sm2p256, md5, sha256, sha512-zbb, sm3 variants. AES, GHASH, ChaCha, SM4 and scalar sha512 .S were not in node's config listing (not verified further) |
| libffi (deps/libffi/src/riscv) | Complete upstream RV32/64 port (ffi.c 578 lines, sysv.S 317 lines) | Base ISA | Complete |
| zlib (Chromium fork) | RVV adler32 (adler32_simd.c lines 369-459); crc32 has dispatch hooks and a vclmul flag only | V | Whether node.gyp defines RISCV_RVV was NOT verified |
| zstd | RVV 16-byte copy and row matching (lazy.c lines 1053-1075) | V, compile-time only (`__riscv_vector`) | Not runtime dispatched |
| Highway | RVV target disabled: tools/v8_gypfiles/highway.gyp defines HWY_BROKEN_TARGETS=HWY_RVV | None | Scalar or other targets only; PR #67459 (Highway EMU128 on riscv64) closed unmerged 2026-11-27 |

No hits exist for `vfloat32m1_t`, so there is no RVV floating-point intrinsic code. Whether V8-generated Wasm SIMD or regexp code reaches RVV in practice was not verified, but issue #67940 suggests Wasm SIMD128 lowers to RVV on a SpacemiT X100 (Section 11).

Comparison (riscv64 against amd64 and arm64): Data not available for an amd64 and arm64 component-level comparison. V8 has first-class TurboFan, Maglev and Liftoff backends on amd64 and arm64 [NEEDS VERIFICATION].

## 5. Build System, Cross-Compilation, and Toolchain

Commands: `./configure` (configure.py) then `make`. configure.py lists riscv64 as a supported arch (line 50) and Maglev architecture (line 58), with host detection of `__riscv` and `__riscv_xlen` (lines 1841-1859). riscv32 is detected but not supported. Makefile lines 1066-1067 and 1099-1100 set DESTCPU and ARCH to riscv64 on riscv64 hosts. Data not available: a documented cross-compile invocation.

Toolchain ([BUILDING.md](https://github.com/nodejs/node/blob/main/BUILDING.md), footnote 5):
- Native riscv64: GCC >= 14 or Clang >= 19, because V8 includes `<riscv_vector.h>` and uses `target("arch=+v")` in deps/v8/src/base/cpu.cc. GCC 13's header errors out without `-march=rv64gcv` and does not support the `target` attribute.
- Cross-compile from x64: the generic floor GCC >= 13.2 or Clang >= 19.1 applies; the riscv-specific requirement does not (code is behind `V8_HOST_ARCH_RISCV64`).
- Also required: Python 3, GNU make, a C++20-capable compiler. Node 26 builds Temporal with a Rust toolchain unless `--v8-disable-temporal-support` is passed (BUILDING.md); rustc >= 1.88 riscv64 availability was not verified.

QEMU: the Makefile comment at lines 927-928 says "Many riscv64 environments (except qemu) fail on the wasm steps here". Unofficial riscv64 builds are cross-compiled with GCC on an x64 host outside Node CI ([#49332](https://github.com/nodejs/node/issues/49332)); native builds were later added ([dev.to](https://dev.to/gounthar/building-nodejs-natively-on-risc-v-a-15-hour-journey-from-fork-to-release-5eap)).

Known build failures (open): [#67428](https://github.com/nodejs/node/issues/67428) (Clang 19, V8 MutablePage cache-line static assertion because hardware_destructive_interference_size is 32 on RISC-V), [#66803](https://github.com/nodejs/node/issues/66803) (cross build failure), [#66845](https://github.com/nodejs/node/issues/66845) (intermittent crash on out/doc/llms.txt), [#65900](https://github.com/nodejs/node/issues/65900) (-latomic link error with llvm/compiler-rt; not shown to be riscv-specific). Closed historical failures include #60838, #58741, #58485 (GCC 15), #53115 and #52678.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| JS interpreter and JIT | Yes | Yes | Yes (Sparkplug, TurboFan, Maglev) with open crashes |
| Wasm | Yes | Yes | Yes; open SIGILL ([#65724](https://github.com/nodejs/node/issues/65724)) and SIMD bug ([#67940](https://github.com/nodejs/node/issues/67940)) |
| OpenSSL asm | Yes | Yes | Yes since PR #62606 (2026-07-10), subset |
| node:ffi | Data not available | Data not available | Yes, native trampoline; test-code-cache fails with FFI on one build ([#64717](https://github.com/nodejs/node/issues/64717)) |
| sea tests | Run | Run | Skipped on riscv64 (PRs #61111, #65569) |

Functional gaps: no official binaries; tests skipped or flaky-marked (sea, readFileSync pipe, WPT concurrency limited, PRs #61111, #67242, #60591, open #64027). No riscv64 CI in the repository.

Performance gaps: Data not available. No nodejs/node issues or PRs matching "riscv64 performance" were found, and no benchmark data was located. Highway RVV is disabled, and zlib/zstd RVV use is unverified, which suggests a SIMD gap [NEEDS VERIFICATION].

Security hardening gaps: Data not available. V8 contains Zimop shadow-stack files (shadow-stack-riscv.*), but whether they are enabled was not verified.

NaN and floating-point semantics: no matching issues were found for "riscv nan floating". No NaN-specific bug was found.

## 7. CI/CD Infrastructure

- GitHub Actions: no riscv64 job. All 47 workflow files contain zero matches for riscv, risc-v or qemu. No .gitlab-ci.yml, Jenkinsfile or .cirrus.yml exists in the repo root.
- Jenkins (ci.nodejs.org): not checked. PR #67430 shows Jenkins PR runs and V8 runs on s390x, x64 benchmark, ppc64le and POWER9, with no riscv64 mentioned on the page.
- unofficial-builds: [nodejs/unofficial-builds](https://github.com/nodejs/unofficial-builds) publishes riscv64 builds, cross-compiled on Ubuntu 20.04 with no test guarantees per its README; the 2025 article describes native builds. The index at unofficial-builds.nodejs.org lists `linux-riscv64-pointer-compression` for v26.14.0, v26.13.1 and v26.13.0. Contents beyond the index were not inspected. Some unofficial-builds commits smoke-test npm (gounthar, 2026-11-09).
- RISE runners: no Node.js job found. The [RISE conda-forge post](https://riseproject.dev/2026/10/30/bringing-the-conda-ecosystem-to-risc-v/) states 269 conda-forge jobs on `ubuntu-24.04-riscv` runners and names no Node.js job. Data not available: the riseproject-dev org repository listing, so the absence of a Node.js job is not conclusive [NEEDS VERIFICATION].
- Hardware seen in bug reports: SpacemiT K1, K3 and X100, SiFive HiFive Unmatched, SG2042.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| GitHub Actions | Yes | Data not available | None |
| Jenkins | Yes (assumed from release process) [NEEDS VERIFICATION] | Data not available | Not checked |
| Real hardware or QEMU in repo CI | n/a | n/a | None |

## 8. Distribution and Release Status

- Official: no riscv64 binaries on nodejs.org (dist index, six latest entries; dist/latest listing). Not verified: GitHub release assets.
- Unofficial: [unofficial-builds](https://github.com/nodejs/unofficial-builds); Docker Hub [gounthar/node-riscv64](https://hub.docker.com/r/gounthar/node-riscv64) (22.x and 24.x on Debian Trixie; states official Node images lack linux/riscv64).
- Ubuntu 26.04: `nodejs` 22.22.1+dfsg+~cs22.19.15-1ubuntu1 available for riscv64 ([packages.ubuntu.com](https://packages.ubuntu.com/search?keywords=nodejs&suite=resolute&searchon=names&section=all)). Older Ubuntu: nodejs 18.19.0+dfsg-6 on noble riscv64 ([Launchpad](https://launchpad.net/ubuntu/noble/riscv64/nodejs/18.19.0+dfsg-6)).
- Alpine: [nodejs riscv64 on edge](https://pkgs.alpinelinux.org/package/edge/main/riscv64/nodejs). Alpine and Alpaquita backported the V8 fix for #67066 downstream.
- Arch RISC-V: an archriscv-packages commit updated nodejs to 26.9.0-1 (referenced in #64538). Fedora shipped 24.22.3 with the same V8 backport (per gounthar in PR #67430). Debian riscv packaging: Data not available beyond a 2022 pkg-javascript-devel thread.
- PyPI: no package named "node-js" ([PyPI JSON API](https://pypi.org/pypi/node-js/json) has no such project). The RISE GitLab index has no node-js package.

What a user must do: install the distro package (Ubuntu 26.04 gives Node 22.22.1), or use an unofficial build, or build from source with GCC >= 14 or Clang >= 19. Users on v24.22.0 through v24.22.3 hit a startup segfault (Section 11); v24.23.0 should fix it.

## 9. Dependencies

Version data for vendored dependencies is from a clone at main (src/node_version.h = 28.0.0-pre). Build, test and release status is inherited from Node itself unless stated; no dependency's own CI was verified.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| V8 (runtime-dependency, critical) | JS engine and JIT; vendored 15.8.62.81 | Yes; complete port; native build needs GCC >= 14 or Clang >= 19 | Active regressions via backports (Section 11) | Unofficial builds and distros | RISE blog post on V8 RISC-V development ([post](https://riseproject.dev/2025/12/09/a-glimpse-into-v8-development-for-risc-v/)); stored report project-reports/v8.md (blue) |
| OpenSSL (runtime-dependency, critical) | TLS and crypto; vendored 4.1.1 | config/archs/linux64-riscv64 (asm and no-asm) | Unknown | Same as Node | Stored report project-reports/openssl.md (blue) |
| GCC (build-dependency, critical) | Compiler; >= 14 for native riscv64 | Native riscv64 GCC available (Ubuntu 26.04 host used gcc 15.2) | n/a | n/a | GCC 13 fails on riscv_vector.h |
| LLVM (build-dependency, optional) | Clang >= 19 alternative | Clang 19 build fails ([#67428](https://github.com/nodejs/node/issues/67428)) | n/a | n/a | Issue open |
| Python (build-dependency, critical) | Build scripts (Python 3) | Available on riscv64 distros; RISE blog states Python officially supports RISC-V ([post](https://riseproject.dev/2026/08/24/python-now-officially-supports-risc-v/)) | n/a | n/a | n/a |
| GYP (build-dependency, critical) | Build generator via configure.py | Handles riscv64 in common.gypi and node.gyp | n/a | n/a | Data not available: no separate GYP riscv64 search |
| GNU make (build-dependency, critical) | Build driver | Available; Makefile has riscv64 host handling | n/a | n/a | n/a |
| zlib (runtime-dependency, critical) | Compression; Chromium fork | RVV adler32 code present; compile definition unverified | Unknown | Same as Node | Stored report project-reports/zlib.md (blue) |
| libffi (runtime-dependency, optional) | node:ffi support | Complete upstream RISC-V port | #64717 test-code-cache failure with FFI | Same as Node | Stored report project-reports/libffi.md |
| Highway (runtime-dependency, optional) | SIMD library used by V8 | RVV target disabled by HWY_BROKEN_TARGETS | Unknown | Same as Node | PR #67459 closed unmerged; stored report project-reports/highway.md (yellow) |
| llhttp (runtime-dependency, critical) | HTTP parser | Wasm module; SIMD variant triggers #67940 on X100 | Open bug | Same as Node | Data not available: no llhttp repository search |
| undici (runtime-dependency, critical) | HTTP client (fetch) | JS; uses llhttp Wasm | Workaround UNDICI_NO_WASM_SIMD=1 | Same as Node | See #67940 |
| libatomic (runtime-dependency, critical) | Atomic builtins from the toolchain | Link failure with llvm/compiler-rt ([#65900](https://github.com/nodejs/node/issues/65900)); earlier #39546 closed | Unknown | n/a | Not shown to be riscv-specific |

Additional vendored dependencies seen (not in the direct list): ICU (project-reports/icu.md, yellow), SQLite (yellow), libuv 1.52, nghttp2 1.71.0, brotli, zstd (RVV code, compile-time only), simdutf, simdjson 5.3.0 (RVV path only when `__riscv_v_intrinsic >= 11000`), Ada 4.1.1 (RVV guard), Abseil, Rust crates for Temporal (rust-version 1.88), c-ares, ngtcp2, uvwasi, LIEF (ELF RISC-V relocations for SEA).

Deep dive, JIT and SIMD: V8 is the only dependency with substantial riscv64 risk. Three open classes of bug trace to V8's RISC-V backend: RVV vector length handling ([#64538](https://github.com/nodejs/node/issues/64538)), Wasm lazy-compilation jump range ([#65724](https://github.com/nodejs/node/issues/65724)), and Wasm SIMD128 lowering ([#67940](https://github.com/nodejs/node/issues/67940)). Fixes are made upstream in V8 and then cherry-picked to Node release lines (for example PR #67430).

## 10. Ecosystem Status

Node.js has the npm ecosystem; pure-JavaScript packages run unchanged on riscv64, while native addons (node-gyp) must be built for riscv64.
- Evidence: on SpacemiT K3, npm, node-gyp and the build-addons step crashed 100% before V8 fixes ([#64538](https://github.com/nodejs/node/issues/64538)); sxa said on 2026-10-02 that the npm crash on most vector systems appears resolved.
- [#50503](https://github.com/nodejs/node/issues/50503) (vite --version failing on Node 18 riscv64) was closed 2024-03-01.
- Data not available: ecosystem size, the fraction of npm native addons with riscv64 prebuilds, and RISE wheel-builder or equivalent coverage (the RISE wheel builder does not list Node.js). RISE's conda-forge post mentions Node.js only in passing, as a larger package needing deeper work.

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#67940](https://github.com/nodejs/node/issues/67940) | SpacemiT X100: v24 segfault in Runtime_InstallBaselineCode; Wasm SIMD (RVV) breaks fetch | Open (2026-12-01) | High | Bug 1 duplicates #67655, should be fixed in v24.23.0. Bug 2: HTTPParserError in fetch, suspected V8 RVV Wasm SIMD128 lowering, unconfirmed, no linked fix. Workaround UNDICI_NO_WASM_SIMD=1 |
| [#67655](https://github.com/nodejs/node/issues/67655) | Every script segfaults since v24.22.0 | Closed 2026-12-01 | Critical (fixed) | Root cause: V8 backport 0b94a9fd23ba (PR #65753) dropped a Push register in GenerateTailCallToReturnedCode. Fix: PR #67430 (V8 ec2f506f97df). Verified on K3: 496/496 on a test/parallel subset |
| [#67066](https://github.com/nodejs/node/issues/67066) | Segfault on riscv64 since v24.22.0 | Open (stale, same bug) | Critical (fixed upstream) | Alpine and Alpaquita backported downstream |
| [#64538](https://github.com/nodejs/node/issues/64538) | SIGILL when V8 detects vector instructions | Open | High | VLEN 1024 hits UNIMPLEMENTED(); LMUL guard picks reserved e64,mf2. V8 "Allow vlen=1024" landed 2026-11-04; whether Node lines carry the fixes is not confirmed |
| [#65724](https://github.com/nodejs/node/issues/65724) | SIGILL in JS->wasm wrapper, lazy compilation | Open | High | Jump beyond JAL range; workaround --no-wasm-lazy-compilation; fix reported in V8 (crrev 8301500), Node status unresolved |
| [#67274](https://github.com/nodejs/node/issues/67274) | [RISCV] Check failed: trampoline_pos - fixup_pos <= kMaxBranchOffset | Open | Medium | Intermittent TurboFan crash; recurrence of #60895 (fixed by #60909) |
| [#64717](https://github.com/nodejs/node/issues/64717) | test-code-cache fails with FFI enabled | Open | Medium | Passes with --without-ffi; compiler bug suspected, unconfirmed |
| [#67428](https://github.com/nodejs/node/issues/67428) | Clang 19 build fails in V8 MutablePage assertion | Open | Medium | Fix belongs in V8 |
| [#66803](https://github.com/nodejs/node/issues/66803) | Fail to cross build for RISC-V | Open | Medium | Issue thread not verified [NEEDS VERIFICATION] |
| [#66845](https://github.com/nodejs/node/issues/66845) | Intermittent crash on out/doc/llms.txt target | Open | Low | Issue thread not verified [NEEDS VERIFICATION] |
| [#65900](https://github.com/nodejs/node/issues/65900) | Unable to find -latomic (llvm/compiler-rt) | Open | Low | Not shown to be riscv-specific |

Correctness bugs: #67940 bug 2 (wrong Wasm SIMD results on X100) and #67655 (fixed). No tracking issue for the port exists. Discrepancy: #67940 states Node v24.22.3 uses "V8 13.6.x", while the clone at main shows V8 15.8; these are different branches, so not contradictory but v24 V8 version was not independently verified [NEEDS VERIFICATION]. Whether v24.23.0 contains the fix is inferred from the PR #67663 link and sxa's comment, not stated directly.

## 12. Objections and Upstream Blockers

- Stated objections: rvagg (soft -1) and targos wanted a dedicated platform team and CI before listing riscv64 ([#42251](https://github.com/nodejs/node/pull/42251)); bnoordhuis refused a non-LTS OpenSSL bump for asm and said Tier 2 needs CI infrastructure and maintainers ([#49332](https://github.com/nodejs/node/issues/49332)). The OpenSSL asm blocker was resolved by PR #62606.
- Technical blockers: V8 RVV handling across heterogeneous VLEN cores (SpacemiT K3), Wasm jump range, GCC 14 / Clang 19 floor for native builds, Highway RVV disabled.
- Organizational blockers: no riscv64 CI in GitHub Actions, no official binaries, Experimental tier means failures do not block releases. A @nodejs/platform-riscv64 team exists (kxxt and luyahan added by Jan 2026).
- Several PRs were closed unmerged: #63868 and #63870 (OpenSSL asm, superseded by #62606), #67459 (Highway EMU128), #65781 (flaky tests), #63976 (FFI float passing).
- Acceptance probability: Data not available. Upstream has accepted riscv64 patches since 2021 and merged the platform-list entry in 2026-02; Tier 2 promotion depends on Build WG CI infrastructure, with no plan found.

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** distro
- Justification: Node.js is a general-purpose runtime, so the optimization modifier does not apply. Upstream has no riscv64 CI: a case-insensitive grep for "riscv" over all 47 files in .github/workflows of [nodejs/node](https://github.com/nodejs/node) found no match, and the external Jenkins CI (ci.nodejs.org) was not checked. riscv64 is only "Experimental" in [BUILDING.md](https://github.com/nodejs/node/blob/main/BUILDING.md), and nodejs.org publishes no riscv64 binaries. Ubuntu 26.04 ships `nodejs` 22.22.1 for riscv64 ([packages.ubuntu.com](https://packages.ubuntu.com/search?keywords=nodejs&suite=resolute&searchon=names&section=all)), and Debian, Alpine and Arch RISC-V also package it. Not verified: the distro riscv64 patch status. Also, Alpine and Alpaquita backported V8 fixes downstream, so the patched or uncertain distribution floor (orange) applies. Not red: riscv64 builds and runs, and the open crash bugs ([#67940](https://github.com/nodejs/node/issues/67940), [#64538](https://github.com/nodejs/node/issues/64538)) are not a confirmed non-functional port. Confidence is medium and the as-of date is 2026-12-04.
- Pending work that could change the grade: open PR #61760 (fix the riscv64 platform-list doc) and open issues #67940, #64538, #67274, #64717 and #65724. Merged 2026 riscv64 work: OpenSSL asm (#62606), Maglev (#62605), the node:ffi riscv64 trampoline, and the v24.x Sparkplug segfault fix (#67430). A @nodejs/platform-riscv64 team exists, and nodejs/unofficial-builds publishes riscv64 builds (cross-compiled and native). Moving to blue or green would need a riscv64 CI job that runs tests, such as RISE runners (RISE involvement in Node.js was not found), and official binaries. No direct RISE involvement found, only a passing Node.js mention in a RISE conda-forge post. Not verified: the unofficial-builds contents, GitHub release assets, and distro patch status [NEEDS VERIFICATION].

## 14. Investment Analysis

RISE check: no dedicated RISE Node.js project, blog post, repository, runner usage or funding was found; only a passing mention in the [conda-forge post](https://riseproject.dev/2026/10/30/bringing-the-conda-ecosystem-to-risc-v/) and indirect V8 work ([post](https://riseproject.dev/2025/12/09/a-glimpse-into-v8-development-for-risc-v/)). Data not available: the riseproject-dev org repository listing, so this is not conclusive. Effort figures below are estimates by the author, not derived from sourced data [NEEDS VERIFICATION].

### 14.1 Functional Enablement

Close the open V8 RVV and Wasm issues (#64538, #65724, #67940) by landing V8 fixes and backporting them to v24.x and v26.x; get the llhttp/undici SIMD bug diagnosed on X100 hardware; resolve the Clang 19 and cross-build failures (#67428, #66803).

### 14.2 Performance Optimization

No benchmark data exists. First step is a baseline measurement. Candidates: enabling Highway RVV (currently disabled), confirming zlib and zstd RVV are compiled in, and wider OpenSSL pre-generated asm (AES, GHASH, ChaCha, SM4 .S files were not in node's config).

### 14.3 CI/CD Infrastructure

Add a riscv64 test job using RISE runners (`ubuntu-24.04-riscv`) or Build WG hardware, which is the stated prerequisite for a Tier 2 conversation. Add riscv64 to release binaries.

### 14.4 Ecosystem Enablement

Measure npm native addon coverage on riscv64 and publish prebuilds; no data currently exists.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Land and backport V8 vlen=1024, LMUL and Wasm fixes (#64538, #65724) | 6-10 | V8 and Node backport maintainers | Critical |
| Functional | Diagnose and fix Wasm SIMD128 RVV lowering bug (#67940) | 4-8 | V8 RISC-V contributors | High |
| Functional | Fix Clang 19 and cross-build failures (#67428, #66803) | 2-4 | Node build contributors | Medium |
| CI/CD | riscv64 test job on RISE runners in nodejs/node or Build WG | 6-10 | Build WG with RISE | High |
| CI/CD | Official riscv64 release binaries | 4-8 | Build and Release WG | High |
| Performance | Baseline benchmarks, enable Highway RVV, verify zlib and zstd RVV | 6-10 | Performance contributors | Medium |
| Ecosystem | npm native addon riscv64 coverage survey | 3-5 | Ecosystem contributors | Low |

## 15. References

- [nodejs/node repository](https://github.com/nodejs/node)
- [Node.js homepage](https://nodejs.org/)
- [BUILDING.md](https://github.com/nodejs/node/blob/main/BUILDING.md)
- [GOVERNANCE.md](https://github.com/nodejs/node/blob/main/GOVERNANCE.md)
- [Issue #49332, Promote RISC-V to an official architecture](https://github.com/nodejs/node/issues/49332)
- [PR #42251, doc: add riscv64 info into platform list](https://github.com/nodejs/node/pull/42251)
- [PR #61760, doc: fix riscv64 info in platform list](https://github.com/nodejs/node/pull/61760)
- [Issue #67940](https://github.com/nodejs/node/issues/67940)
- [Issue #67655](https://github.com/nodejs/node/issues/67655)
- [Issue #67066](https://github.com/nodejs/node/issues/67066)
- [PR #67430, v24.x V8 cherry-pick ec2f506f97df](https://github.com/nodejs/node/pull/67430)
- [Issue #64538](https://github.com/nodejs/node/issues/64538)
- [Issue #65724](https://github.com/nodejs/node/issues/65724)
- [Issue #67274](https://github.com/nodejs/node/issues/67274)
- [Issue #64717](https://github.com/nodejs/node/issues/64717)
- [Issue #67428](https://github.com/nodejs/node/issues/67428)
- [Issue #66803](https://github.com/nodejs/node/issues/66803)
- [Issue #66845](https://github.com/nodejs/node/issues/66845)
- [Issue #65900](https://github.com/nodejs/node/issues/65900)
- [Issue #37856, Add riscv64 backend for node.js](https://github.com/nodejs/node/issues/37856)
- [PR #37980, riscv64: Add riscv64 configure](https://github.com/nodejs/node/pull/37980)
- [PR #52888, tools: fix riscv64 build failed](https://github.com/nodejs/node/pull/52888)
- [PR #49284, doc: add riscv64 to list of architectures](https://github.com/nodejs/node/pull/49284)
- [Issue #52678](https://github.com/nodejs/node/issues/52678)
- [Issue #50503](https://github.com/nodejs/node/issues/50503)
- [Issue #45059](https://github.com/nodejs/node/issues/45059)
- [nodejs/unofficial-builds](https://github.com/nodejs/unofficial-builds)
- [nodejs.org dist index](https://nodejs.org/dist/index.json)
- [v8-riscv/node wiki](https://github.com/v8-riscv/node/wiki)
- [gounthar/node-riscv64 on Docker Hub](https://hub.docker.com/r/gounthar/node-riscv64)
- [Building Node.js natively on RISC-V (dev.to)](https://dev.to/gounthar/building-nodejs-natively-on-risc-v-a-15-hour-journey-from-fork-to-release-5eap)
- [Ubuntu resolute nodejs package search](https://packages.ubuntu.com/search?keywords=nodejs&suite=resolute&searchon=names&section=all)
- [Ubuntu noble riscv64 nodejs 18.19.0 (Launchpad)](https://launchpad.net/ubuntu/noble/riscv64/nodejs/18.19.0+dfsg-6)
- [Alpine edge riscv64 nodejs](https://pkgs.alpinelinux.org/package/edge/main/riscv64/nodejs)
- [PyPI node-js JSON API](https://pypi.org/pypi/node-js/json)
- [RISE: Bringing the conda ecosystem to RISC-V](https://riseproject.dev/2026/10/30/bringing-the-conda-ecosystem-to-risc-v/)
- [RISE: A glimpse into V8 development for RISC-V](https://riseproject.dev/2025/12/09/a-glimpse-into-v8-development-for-risc-v/)
- [RISE: Python now officially supports RISC-V](https://riseproject.dev/2026/08/24/python-now-officially-supports-risc-v/)
