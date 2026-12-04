---
title: bytedance/sonic
parent: Project Reports
color: orange
dependencies:
  - name: Go
    relation: build-dependency
    criticality: critical
  - name: cloudwego/base64x
    relation: runtime-dependency
    criticality: critical
  - name: klauspost/cpuid
    relation: runtime-dependency
    criticality: optional
  - name: twitchyliquid64/golang-asm
    relation: runtime-dependency
    criticality: optional
  - name: golang.org/x/arch
    relation: test-dependency
    criticality: optional
  - name: bytedance/gopkg
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="bytedance-sonic" %}

# bytedance/sonic

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange<br/>
**Optimization level:** absent<br/>
**Scope:** RISC-V (riscv64/linux) support status for bytedance/sonic<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

[bytedance/sonic](https://github.com/bytedance/sonic) is a Go JSON library (module `github.com/bytedance/sonic`, `go 1.18` in go.mod, README states Go 1.18 to 1.27). Its value is speed: on amd64 and arm64 it uses JIT-generated codecs and SIMD native kernels (AVX2/SSE on amd64, NEON/SVE on arm64) compiled from C sources in `native/`. On every other architecture it compiles a thin wrapper over the standard library `encoding/json` (`compat.go`, `apiKind = UseStdJSON`).

Governance: no foundation. The README states "Sonic is a subproject of CloudWeGo", a ByteDance-originated organisation; the [cloudwego community membership page](https://github.com/cloudwego/community/blob/main/COMMUNITY_MEMBERSHIP.md) lists Sonic under "Serdes" and uses a role model (Member, Committer, Reviewer, Approver, Maintainer) without naming maintainers. The repo has no MAINTAINERS, OWNERS, CODEOWNERS or GOVERNANCE file. License is Apache-2.0. Over the 402 commits of available history (depth-limited), the main committers use @bytedance.com addresses (Yi Duan, liuqiang/liu19, chenzhuoyu). Huawei contributors (hanchao, plus a "double_free" gitcode.com address, company [NEEDS VERIFICATION]) contributed the arm64 JIT and SVE work from December 2025.

Stance on new ports: no stated policy. README says Sonic "DOES NOT ensure to support all environments" and falls back to `encoding/json`. In 2023 a contributor replied in [issue #538](https://github.com/bytedance/sonic/issues/538) that "Sonic currently only supports amd64". Since then arm64 was accepted with substantial external contribution, and a maintainer (liuq19) opened the riscv64 CI PR and the riscv64 GC fix, so maintainers engage with riscv64 as a fallback target.

## 2. Port History and Upstreaming Timeline

There is no native riscv64 port. Neither the git history nor the tree contains riscv support; the only "riscv" string in the repo is a GOARCH name list in [tools/asm2arm/arm.py](https://github.com/bytedance/sonic/blob/main/tools/asm2arm/arm.py) (lines 2182-2183), an arm64 assembly conversion helper.

| Date | Event | Source |
|---|---|---|
| 2023-10-15 | Issue #538 opened for loong64 "missing function body" in internal/rt/gcwb.go; reply: sonic only supports amd64. Closed 2023-10-31 | [#538](https://github.com/bytedance/sonic/issues/538) |
| 2024-10-06 | Comment on #538 reports the same error on loong64 and riscv64 at internal/rt/fastmem.go:145:6 (v1.12.3) | [#538](https://github.com/bytedance/sonic/issues/538) |
| 2026-06-26 | PR #958 (BoyaoWang430) adds a riscv64 asm stub for internal/rt.MoreStack; closed same day by author, unmerged | [#958](https://github.com/bytedance/sonic/pull/958) |
| 2026-06-26 | PR #959 (maintainer liuq19) opened: riscv64 CI workflow; retitled 2026-07-29 to QEMU compile and smoke tests | [#959](https://github.com/bytedance/sonic/pull/959) |
| 2026-10-20 | PR #998 merged (merge commit 02863a8): fixes riscv64 "found bad pointer in Go heap" in fallback AST scanners | [#998](https://github.com/bytedance/sonic/pull/998) |
| 2026-10-26 | wdp2020 approves #959 ("LGTM"); shenyj3 had approved earlier; still unmerged on 2026-12-04 | [#959](https://github.com/bytedance/sonic/pull/959) |
| 2026-10-27 | v1.15.5 released; release notes list #998 | [releases](https://github.com/bytedance/sonic/releases) |

Key contributors: liuq19 (ByteDance, maintainer, #959 and #998), wdp2020 and shenyj3 (reviewers, affiliation not established), BoyaoWang430 (#958, affiliation not established). Fully upstream: no. The only upstreamed riscv64 item is the #998 fix; the CI is unmerged. How the "missing function body" build failure from #958 and #538 was resolved on main is not established; main contains `internal/rt/asm_compat.s`, a 10-line no-op `MoreStack` stub tagged for non-amd64 builds, which is the likely mechanism, but the commit that introduced it is not identified (shallow history) [NEEDS VERIFICATION]. Main contains no riscv64-named asm file, consistent with #958 (which adds `internal/rt/asm_riscv64.s`) being closed unmerged.

## 3. Upstream Support Tier

No formal tier policy exists. The README lists "CPU: AMD64 / (ARM64, need go1.20 above)"; RISC-V is not listed. No riscv64 CI runs on main, and no release is gated on riscv64.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| README listed | Yes | Yes (Go 1.20+) | No |
| CI on main | test-x86.yml, compatibility_test.yml | test-arm64.yml (ubuntu-24.04-arm, macos-15) | None |
| Native/JIT | Yes | Yes (JIT, NEON, SVE) | No (encoding/json fallback) |
| Official binaries | n/a (Go source module) | n/a | n/a |

## 4. Technical Architecture and RISC-V-Specific Subsystems

Build tags select the implementation. Native and JIT: `(amd64 && go1.17 && !go1.28) || (arm64 && go1.20 && !go1.28)`. Fallback: `(!amd64 && !arm64) || go1.28 || !go1.17 || (arm64 && !go1.20)`, which riscv64 takes (as do loong64, ppc64le, s390x). File counts with the architecture in the file name (main at HEAD c5d2649, 2026-12-04): amd64 68, arm64 77, riscv64 0. `internal/native` has `avx2/`, `sse/`, `neon/` and dispatch files only for amd64 and arm64. `native/simd.h` has an AVX2 section and a "TODO: support NEON, AVX512" comment; no RVV path.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| SIMD scanners/parsers (skip, vstring, vnumber, validate_utf8, quote/unquote) | AVX2 and SSE, generated from C | NEON (SVE added) | Missing; Go/encoding/json fallback |
| Number formatting (f64toa, i64toa, ...) | Native asm | Native asm | Missing; standard library |
| JIT decoder/encoder | Yes (x86 encoder) | optdec/VM, JIT added Dec 2025 | Missing |
| internal/rt MoreStack | Native | Native | No-op stub in asm_compat.s [NEEDS VERIFICATION on origin] |
| Base64 | base64x SIMD | base64x | Stdlib fallback (base64_compat.go) |
| Public API (Marshal/Unmarshal/ast) | Full | Full | Functional via compat fallback |

No RISC-V ISA extensions are used; there is no RVV, Zba or Zbb code.

## 5. Build System, Cross-Compilation, and Toolchain

Sonic is pure Go with no CMake, Dockerfile or configure step. On riscv64 no C is compiled and cgo is not needed.

- Native: `go build ./...` and `go test ./...`
- Cross-compile: `GOOS=linux GOARCH=riscv64 go build ./...`
- Cross-compile tests: `GOOS=linux GOARCH=riscv64 go test -c .`

Only a Go toolchain is required (go.mod `go 1.18`; README: Go 1.18 to 1.27; Go 1.24.0 unsupported per golang/go#71672). These commands are inferred from build tags and not run [NEEDS VERIFICATION]. Repo scripts `scripts/build-x86.sh` (clang-13) and `scripts/build-arm.sh` regenerate native code for x86 and arm64 only; `scripts/qemu.sh` runs amd64 tests on arm hosts and is not riscv-related. Known build failure: "internal/rt/fastmem.go:145:6: missing function body" on riscv64 for v1.12.3 ([#538](https://github.com/bytedance/sonic/issues/538), [#958](https://github.com/bytedance/sonic/pull/958)). QEMU is used in the unmerged [PR #959](https://github.com/bytedance/sonic/pull/959) (docker/setup-qemu-action with riscv64/ubuntu:24.04).

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| JSON Marshal/Unmarshal | Native | Native | encoding/json wrapper |
| ast (generic access) | Native scanners | Native scanners | Go fallback scanners |
| JIT codecs | Yes | Yes | No |
| SIMD | AVX2/SSE | NEON/SVE | None |
| UseUnicodeErrors assertion | Tested | Tested | Native-only; test skipped on fallback (#998) |

Functional gaps: sonic-specific behaviour that depends on native code (for example the UseUnicodeErrors option assertion skipped on fallback in [PR #998](https://github.com/bytedance/sonic/pull/998)) is not exercised on riscv64. Performance gap: riscv64 gets no speedup over the standard library; no riscv64 benchmark data was found in issues or PRs; absence elsewhere is not confirmed [NEEDS VERIFICATION]. Security hardening: Data not available. NaN / floating-point semantics: Data not available; no riscv64-specific issue was found.

## 7. CI/CD Infrastructure

Main has no riscv64 CI. All seven workflows in [.github/workflows](https://github.com/bytedance/sonic/tree/main/.github/workflows) (benchmark, compatibility_test, compatibility_test-windows, fuzzing, lint, test-arm64, test-x86) contain no match for riscv, risc-v or qemu. All use `on: pull_request` only (no push, schedule or dispatch). No other CI config (.gitlab-ci.yml, Jenkinsfile, .cirrus.yml) exists.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Workflow | test-x86.yml | test-arm64.yml | None on main |
| Runners | ubuntu-latest, windows-latest, macos-15-intel | ubuntu-24.04-arm, macos-15 | n/a |
| Go versions | 1.18.x, 1.21.x, 1.25.x, 1.27.0-rc.2 | 1.20.x, 1.22.x, 1.25.x, 1.27.0-rc.2 | n/a |
| Hardware | GitHub-hosted | GitHub-hosted | n/a |

Open [PR #959](https://github.com/bytedance/sonic/pull/959) adds `.github/workflows/test-riscv64.yml` (110 lines): QEMU emulation on GitHub-hosted ubuntu-24.04, not RISE self-hosted runners and not native hardware. Go 1.22.12 compiles and starts all supported test binaries (`-run "^$"`); Go 1.26.5 does the same with `-race`; four root-package tests (`TestCompat(UnmarshalStd|MarshalStd|EncoderStd|DecoderStd)`) run for real. The full suite is skipped because stress tests such as ast.TestGC_Encode are too slow under QEMU. The PR page also mentions ubuntu-24.04-riscv runners and Codecov riscv64 flags, which is not reconciled with the later QEMU description (possible earlier revision) [NEEDS VERIFICATION]. Codecov on the PR: 53.45% vs 51.86% on main. It has two approvals and is unmerged since 2026-06-26; the blocker is not stated.

## 8. Distribution and Release Status

Sonic is a Go source module distributed through the Go module proxy; latest is v1.15.5 (2026-10-26T06:18:24Z per the [module proxy](https://proxy.golang.org/github.com/bytedance/sonic/@v/list); the [releases page](https://github.com/bytedance/sonic/releases) shows 27 Oct). Go source modules carry no architecture-specific binaries. Data not available: GitHub release asset filenames; each release shows "Assets 2", presumably the auto-generated source archives [NEEDS VERIFICATION]. No release notes mention riscv64 explicitly. PyPI: no project named bytedance/sonic, sonic or bytedance-sonic, so no wheels. RISE wheel builder: not listed. Ubuntu 26.04 (resolute): not verified; Debian has no source package golang-github-bytedance-sonic. Arch Linux RISC-V: not verified.

To use sonic on riscv64: `go get github.com/bytedance/sonic@v1.15.5` or later (includes the #998 GC fix) and build with the Go toolchain. The result is the encoding/json fallback.

## 9. Dependencies

Source: [go.mod](https://github.com/bytedance/sonic/blob/main/go.mod). Ubuntu package presence and riscv64 status below are not verified against a package database. Go "-dev" packages are Architecture: all, so presence in Ubuntu does not confirm riscv64 builds.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| Go | Build toolchain (critical) | Go has supported linux/riscv64 since 1.14 | Data not available | Official linux-riscv64 tarballs (go.dev/dl, used by PR #959) | [RISE Go post](https://riseproject.dev/2025/04/04/advancing-go-on-risc-v-progress-through-the-rise-project/) |
| cloudwego/base64x | SIMD-assisted base64 (critical at runtime; v0.1.6) | Not verified (source not read); sonic has a stdlib base64_compat.go for non-amd64 | Not verified | Source module; not in Ubuntu resolute | No riscv64 issues found |
| klauspost/cpuid | CPU feature detection for SIMD dispatch (optional; v2.2.9) | Believed to build; not verified | Not verified | Source module; golang-github-klauspost-cpuid-dev present in resolute | [Issue "Support RISC-V"](https://github.com/klauspost/cpuid/issues/158), closed |
| twitchyliquid64/golang-asm | Go assembler fork used by the amd64 JIT (optional; v0.15.1) | Not verified | Not verified | Source module; not found in Ubuntu resolute | No riscv64 issues found; unmaintained since about 2021 [NEEDS VERIFICATION] |
| golang.org/x/arch | Disassemblers for tools and tests (test dependency; 2021 pseudo-version) | Pure Go; not verified | Not verified | Source module; golang-golang-x-arch-dev present in resolute | Not verified: no riscv64 report found |
| bytedance/gopkg | Utility library (optional; v0.1.3) | Not verified | Not verified | Source module | No riscv64 issues found |

Additional dependencies found: `github.com/bytedance/sonic/loader` v0.5.3 (same repo, JIT code loader, used only by amd64/arm64 JIT paths; no riscv code), `golang.org/x/sys` v0.22.0 (indirect, in resolute), `davecgh/go-spew`, `stretchr/testify`, `pmezard/go-difflib`, `gopkg.in/yaml.v3` (tests only, pure Go). On riscv64 the JIT-related dependencies (golang-asm, loader, cpuid) are not exercised because the fallback build excludes those paths [NEEDS VERIFICATION, inferred from build tags].

## 11. Known Bugs and Active Issues

No riscv64 issues exist in bytedance/sonic (only #538 mentions riscv64, via a comment; no issues on riscv64 NaN/floating-point or performance were found).

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#998](https://github.com/bytedance/sonic/pull/998) | fix(ast): avoid GC-visible end pointers in fallback scanners | Merged 2026-10-20, in v1.15.5 | High (correctness, runtime fatal) | Fallback scanners kept a one-past-the-end pointer live across a GC safe point; riscv64 fatal "found bad pointer in Go heap". QEMU 8.2.2, Go 1.26.9 and 1.27.2: unpatched 20/20 failed, patched 20/20 passed |
| [#538](https://github.com/bytedance/sonic/issues/538) | loong64 compile error | Closed 2023-10-31 | Medium | riscv64 mentioned in a 2024-10-06 comment (v1.12.3, fastmem.go:145); not riscv64-specific |
| [#958](https://github.com/bytedance/sonic/pull/958) | support riscv64 fallback build | Closed, unmerged | Medium | MoreStack asm stub |
| [#959](https://github.com/bytedance/sonic/pull/959) | RISC-V QEMU compile and smoke tests | Open | n/a | CI only |

Correctness bugs: the #998 class of bug (GC-unsafe unsafe.Pointer arithmetic) was found by manual QEMU testing, not by CI; without riscv64 CI on main, similar regressions would not be caught. #998 is merged (merge commit 02863a8) and the release notes list it.

## 12. Objections and Upstream Blockers

Stated objections: none to riscv64 specifically. The 2023 reply in #538 that sonic supports only amd64 predates arm64 support. Technical blockers: a native riscv64 backend needs a RVV (or scalar) native kernel set, a riscv64 asm conversion tool (the existing asm2arm tool targets arm64 only), a riscv64 JIT encoder and loader work; Go 1.28 build constraints currently disable native paths on all architectures [NEEDS VERIFICATION]. Organizational blockers: ByteDance maintainers are the reviewers; PR #959 has sat approved but unmerged since 2026-10-26 with no stated reason. Acceptance probability: fallback-mode fixes and CI have been accepted or are approved (#998 merged, #959 approved); native riscv64 acceleration has no upstream proposal, so acceptance cannot be assessed. RISE involvement: none found. ByteDance is not listed on the [RISE members page](https://riseproject.dev/members/); "Douyin Vision Co., Ltd." is a General member, but no link to sonic was found and its relation to ByteDance is unconfirmed.

## 13. Readiness Assessment

- **Color:** orange (optimization-absent)
- **Release provider:** none
- **Optimization level:** absent. Sonic's value comes from amd64/arm64 JIT and SIMD; riscv64 gets a thin `encoding/json` wrapper with no speedup over the standard library. Operations lacking riscv64 implementations: all SIMD scanners and parsers, number formatting, JIT decoder and encoder, base64 acceleration. A closing path would be RVV native kernels plus a riscv64 JIT/loader (not proposed upstream).

Justification: there is no RISC-V-specific code in the repo (the only "riscv" string is a GOARCH list in [tools/asm2arm/arm.py](https://github.com/bytedance/sonic/blob/main/tools/asm2arm/arm.py)), main has no riscv64 CI ([workflows](https://github.com/bytedance/sonic/tree/main/.github/workflows)), and the [README](https://github.com/bytedance/sonic) lists only AMD64 and ARM64. The library builds and runs via the fallback and a riscv64 GC bug was fixed in [PR #998](https://github.com/bytedance/sonic/pull/998) (v1.15.5), so the grade is orange rather than red. No distribution floor was applied: Ubuntu riscv64 availability is not verified and no Debian-style package was found.

Pending work: open [PR #959](https://github.com/bytedance/sonic/pull/959) (liuq19, approved by shenyj3 and wdp2020, unmerged) would add QEMU compile and smoke CI. That is partial testing under emulation, so it would justify yellow at best, while the optimization cap (absent) keeps the grade at orange. Closed PR #958 was not merged. No RISE involvement was found. No RVV or JIT backend is planned upstream. A reportedly existing riseproject-dev/sw-ecosystem [PR #10](https://github.com/riseproject-dev/sw-ecosystem/pull/10) (2026-11-17) also grades sonic orange; this rests on a secondary summary only [NEEDS VERIFICATION].

## 14. Investment Analysis

RISE check: no RISE blog post, repository, runner use or funded work for sonic was found (the 10 most recent RISE posts have no match for "sonic"; no riseproject-dev repository for sonic was found; the full org repository list is not verified). Effort figures below are estimates by the author, not sourced from upstream.

### 14.1 Functional Enablement

The fallback already works; remaining work is keeping it working. Land the CI in #959 (review nudge, rebase: the branch was 101 commits behind main), and add regression tests for GC-unsafe pointer patterns in the fallback scanners. If native acceleration is wanted, it is a separate large effort (see 14.2).

### 14.2 Performance Optimization

No riscv64 speedup exists. Options: (a) accept the encoding/json fallback (zero cost, no gain); (b) write RVV kernels for the C sources in `native/`, a riscv64 asm conversion tool, and riscv64 JIT and loader support, a multi-quarter project that needs ByteDance maintainer agreement (no upstream proposal exists). Before sizing, benchmark the fallback against alternative Go JSON libraries on riscv64 hardware; no riscv64 benchmark data was found.

### 14.3 CI/CD Infrastructure

Merge PR #959 (QEMU smoke), then extend to a native riscv64 runner (RISE or vendor hardware) running the full suite on push/schedule, since the QEMU workflow skips stress tests and main workflows trigger on pull_request only.

### 14.4 Ecosystem Enablement

Not applicable; sonic has no significant dependent package ecosystem that must be enabled on riscv64 (Section 10 omitted). Downstream Go projects that import sonic already build via the fallback.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Push #959 to merge; fix review feedback and rebase | 1 | Upstream maintainer / contributor | High |
| Functional | Verify base64x, cpuid and golang-asm build and test on riscv64 | 1 | Contributor | Medium |
| CI/CD | Native riscv64 runner running the full suite | 2-3 | RISE / vendor | Medium |
| Performance | riscv64 benchmark of fallback vs alternatives | 2 | Contributor | Medium |
| Performance | RVV native kernels, asm conversion tool, JIT and loader port | 40+ (rough estimate) | Vendor with upstream agreement | Low |

## 15. References

- [bytedance/sonic repository](https://github.com/bytedance/sonic)
- [sonic CI workflows](https://github.com/bytedance/sonic/tree/main/.github/workflows)
- [tools/asm2arm/arm.py](https://github.com/bytedance/sonic/blob/main/tools/asm2arm/arm.py)
- [sonic go.mod](https://github.com/bytedance/sonic/blob/main/go.mod)
- [PR #959: ci: add RISC-V QEMU compile and smoke tests](https://github.com/bytedance/sonic/pull/959)
- [PR #958: fix(rt): support riscv64 fallback build](https://github.com/bytedance/sonic/pull/958)
- [PR #998: fix(ast): avoid GC-visible end pointers in fallback scanners](https://github.com/bytedance/sonic/pull/998)
- [Issue #538: loong64 CPU compile error](https://github.com/bytedance/sonic/issues/538)
- [sonic releases](https://github.com/bytedance/sonic/releases)
- [Go module proxy version list for sonic](https://proxy.golang.org/github.com/bytedance/sonic/@v/list)
- [CloudWeGo community membership](https://github.com/cloudwego/community/blob/main/COMMUNITY_MEMBERSHIP.md)
- [klauspost/cpuid issue 158: Support RISC-V](https://github.com/klauspost/cpuid/issues/158)
- [RISE members](https://riseproject.dev/members/)
- [RISE: Advancing Go on RISC-V](https://riseproject.dev/2025/04/04/advancing-go-on-risc-v-progress-through-the-rise-project/)
- [riseproject-dev/sw-ecosystem PR #10 (unverified secondary source)](https://github.com/riseproject-dev/sw-ecosystem/pull/10)
