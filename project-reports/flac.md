---
title: FLAC
parent: Project Reports
color: orange
dependencies:
  - name: libogg
    relation: runtime-dependency
    criticality: optional
  - name: libiconv
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="flac" %}

# FLAC

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** orange (downstream-only)<br/>
**Scope:** RISC-V (riscv64/linux) support status for FLAC<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

FLAC (Free Lossless Audio Codec) is a C library (libFLAC), a C++ wrapper (libFLAC++) and command-line tools (flac, metaflac) for lossless audio compression. Upstream is [xiph/flac](https://github.com/xiph/flac); homepage [xiph.org/flac](https://xiph.org/flac/). The format is formally specified in RFC 9639 (19 Dec 2024), per the xiph.org/flac page. The latest release is 1.5.0 (11 Feb 2025, per CHANGELOG.md); CMake project version is 1.5.0. Upstream releases are source tarballs [NEEDS VERIFICATION: release asset list not verified].

Governance:
- Foundation: Xiph.Org Foundation (copyright header in README.md: "Copyright (C) 2011-2025 Xiph.Org Foundation"). Original author Josh Coalson (2000-2009). Maintainers per AUTHORS: Erik de Castro Lopo 2012-2020; Martijn van Beurden (ktmf01) from 2022.
- Model: one volunteer maintainer plus occasional contributors. Martijn van Beurden made 145 commits since 2024-01-01 and 308 since 2023-01-01 from a personal address; every other author made at most 4 commits in that window. The only corporate-domain address found is a Red Hat contributor with 2 commits, a one-off, not a maintainer role.
- Sponsors: none listed on xiph.org/flac. No corporate maintainers identified.
- Licence: libFLAC and libFLAC++ under the Xiph.Org BSD-like licence (COPYING.Xiph); programs and plugins under GPL; documentation under GNU FDL.
- Community stance on new ports: no tier or platform policy exists (no MAINTAINERS, CODEOWNERS, PLATFORMS.md or SUPPORT.md). CONTRIBUTING.md lists goals only, including realtime decoding on modest hardware and building with GCC, Clang, Visual Studio and Intel C++. The maintainer's stance on RISC-V is in [issue 646](https://github.com/xiph/flac/issues/646): the code "just compiles on RISC-V" and architecture-specific optimizations are "nice to have, not strictly necessary". The maintainer requires measured speedups and test coverage before accepting SIMD code (see Section 12).

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2023-08-08 | PR 642 "Introduce Risc-V Vector Intrinsic Support" opened by gkalsi | [PR 642](https://github.com/xiph/flac/pull/642) |
| 2023-08-10 | PR 642 converted to draft; dynamic RVV detection added | [PR 642](https://github.com/xiph/flac/pull/642) |
| 2023-08-16 | gcc-13.2 link failure on __riscv_vsetvlmax_e8m1 reported, then fixed | [PR 642](https://github.com/xiph/flac/pull/642) |
| 2023-09-07 | Issue 646 opened; maintainer states FLAC "just compiles on RISC-V" | [Issue 646](https://github.com/xiph/flac/issues/646) |
| 2023-09-17 | Issue 646 closed as completed | [Issue 646](https://github.com/xiph/flac/issues/646) |
| 2024-05-28 | camel-cdr benchmarks PR 642 on a C908: RVV 0.531 s vs scalar 0.503 s | [PR 642](https://github.com/xiph/flac/pull/642) |
| 2024-07-29 | Cross-reference from openEuler oerv-team issue 944 (add vector optimizations to FLAC) | [PR 642](https://github.com/xiph/flac/pull/642) |
| 2025-08-12 | Maintainer asks whether PR 642 is still relevant; no reply recorded | [PR 642](https://github.com/xiph/flac/pull/642) |
| 2026-01-25 | PR 642 closed unmerged by ktmf01 as stale ("no hardware to test") | [PR 642](https://github.com/xiph/flac/pull/642) |
| 2026-06-10 | PR 907 "Add initial RISC-V platform recognition" opened and closed unmerged by its author the same day | [PR 907](https://github.com/xiph/flac/pull/907) |

Key contributors: gkalsi (PR 642 author, org not stated), enh-google, appujee, negge, camel-cdr (reviewers), carlosqwqqwq (PR 907 author), wangyuliu (issue 646 author). Organizations are not stated in the findings.

Is it fully upstream? There is nothing to upstream: master contains no RISC-V code. A case-insensitive grep of the whole tree at HEAD [59fa340](https://github.com/xiph/flac) (2026-10-28) for riscv, risc-v and rvv matched no file, and no GitHub commit or code matches exist. No first RISC-V commit exists. The generic C code is the riscv64 path.

## 3. Upstream Support Tier

No formal tier policy exists. Evidence of the de facto tier: README names "x86, x86_64, ARMv7, ARMv8 and PowerPC" as architectures, and RISC-V is not named. No release-blocking riscv64 test, no riscv64 CI, no official riscv64 binaries.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Named in README | Yes | Yes (ARMv8) | No |
| SIMD code upstream | Yes (11 files) | Yes (1 file, NEON) | None |
| Upstream CI | GitHub Actions (ubuntu, macos, windows, MSYS2) | Travis only (.travis.yml, dist focal) | None |
| Official binaries | Source tarballs only [NEEDS VERIFICATION] | Same | Same |

Maintainer's own statement: porting effort is "essentially zero" for architectures that GCC or LLVM target ([issue 646](https://github.com/xiph/flac/issues/646)).

## 4. Technical Architecture and RISC-V-Specific Subsystems

FLAC has no JIT, no crypto and no hand-written assembly (no .s, .S, .asm or NASM files in the tree). Architecture-specific code is C intrinsics in src/libFLAC:

- x86/x86_64: 11 files, 4,944 lines: fixed_intrin_{sse2,ssse3,sse42,avx2}.c, lpc_intrin_{sse2,sse41,avx2,fma}.c, stream_encoder_intrin_{sse2,ssse3,avx2}.c.
- ARM64: lpc_intrin_neon.c (1273 lines), gated by FLAC__CPU_ARM64, FLAC__HAS_NEONINTRIN and FLAC__HAS_A64NEONINTRIN.
- riscv64: 0 files.

cpu.c distinguishes only IA32, X86_64 and UNKNOWN. cpu.h defines only FLAC__CPU_X86_64 and FLAC__CPU_IA32; ARM64 is defined by configure.ac line 131.

| Component | amd64 | arm64 | riscv64 |
|---|---|---|---|
| LPC autocorrelation and residual | Intrinsics (SSE2, SSE4.1, AVX2, FMA) | Intrinsics (NEON) | Scalar C |
| Fixed-predictor residual | Intrinsics (SSE2, SSSE3, SSE4.2, AVX2) | Scalar C | Scalar C |
| Stream-encoder bit-count helpers | Intrinsics (SSE2, SSSE3, AVX2) | Scalar C | Scalar C |
| Hand-tuned assembly | Missing | Missing | Missing |
| Runtime CPU detection | Present | Compile-time only [NEEDS VERIFICATION: detection code not read] | Missing; needed only if RVV code is added |
| RVV intrinsics | n/a | n/a | Missing (PR 642 closed unmerged) |
| Platform recognition macros | Yes | Yes | Missing (PR 907 closed unmerged) |

Out-of-tree reference: FFmpeg has its own RVV FLAC DSP (libavcodec/riscv/flacdsp_init.c, for example ff_flac_wasted32_rvv) per the [FFmpeg doxygen](https://lists.ffmpeg.org/doxygen/trunk/riscv_2flacdsp__init_8c_source.html). That is FFmpeg's decoder, not xiph/flac.

## 5. Build System, Cross-Compilation, and Toolchain

Upstream has no riscv64 build documentation, toolchain file, Dockerfile, CI job or CMake/autoconf logic. Checked and absent at HEAD: BUILDING.md, INSTALL, docs/cross-compilation.md, cmake/riscv64.cmake, any Dockerfile. configure.ac (lines 115-135) special-cases only x86_64, i*86 and arm64/aarch64; CheckCPUArch.cmake and CheckA64NEON.cmake detect x86 and ARM64 only. Every other CPU falls through to generic C.

Documented build systems (README): CMake (cmake_minimum_required 3.12...3.31) and GNU autotools. Options with defaults: BUILD_CXXLIBS=ON, BUILD_PROGRAMS=ON, BUILD_EXAMPLES=ON, BUILD_TESTING=ON, BUILD_DOCS=ON, WITH_OGG=ON, ENABLE_MULTITHREADING=ON, BUILD_SHARED_LIBS=OFF. Autotools switches used in CI include --disable-asm-optimizations, --disable-ogg and --enable-multithreading=yes|pthread|c11threads|no.

Commands derived from the build files, not upstream-documented and not tested [NEEDS VERIFICATION]:

- Native CMake: `cmake -S flac -B build -G Ninja -DCMAKE_BUILD_TYPE=Release && cmake --build build && ctest --test-dir build`
- Native autotools: `./autogen.sh && ./configure && make && make check`
- Cross-compile: `cmake -S flac -B build -G Ninja -DCMAKE_SYSTEM_NAME=Linux -DCMAKE_SYSTEM_PROCESSOR=riscv64 -DCMAKE_C_COMPILER=riscv64-linux-gnu-gcc -DCMAKE_CXX_COMPILER=riscv64-linux-gnu-g++ -DWITH_OGG=OFF -DBUILD_DOCS=OFF` (autotools: `./configure --host=riscv64-linux-gnu`). Package names are an assumption.
- Running cross-built binaries under `qemu-riscv64 -L /usr/riscv64-linux-gnu` is an assumed approach; FLAC does not document QEMU.

Toolchain minimums: none documented upstream. The oldest compiler exercised by upstream CI is gcc:9 (.gitlab-ci.yml). Known build failures: none on master. PR 642 (never merged) hit a gcc-13.2 link failure on __riscv_vsetvlmax_e8m1 and required Clang 16+ for its RVV code.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Encode and decode (FLAC, Ogg FLAC) | Yes | Yes | Yes, generic C; packaged by distros |
| SIMD-accelerated LPC | Yes | Yes | No |
| SIMD-accelerated fixed predictor and bit counting | Yes | No | No |
| Multithreading (pthread or C11) | Yes | Yes | Yes (generic code) |

Functional gaps: none identified. The maintainer states only the x86, x86_64 and ARM64 optimizations are lost ([issue 646](https://github.com/xiph/flac/issues/646)).

Performance gaps: no riscv64 vs arm64 or amd64 measurement exists. The only RISC-V datum is a C908 (VLEN=128, in-order) run of examples/c/encode/file/encode_file from [PR 642](https://github.com/xiph/flac/pull/642): RVV 0.531 s, scalar 0.503 s, RVV without autocorrelation 0.502 s. RVV was about 5.6% slower, attributed to the vectorized autocorrelation (LMUL=8 poor for small lags, fixed vl=4). [NEEDS VERIFICATION: single source, a PR comment.] Data not available: any riscv64 vs arm64 benchmark.

Security hardening: CMake options WITH_FORTIFY_SOURCE and WITH_STACK_PROTECTOR default ON; no riscv64-specific gap found. NaN and floating-point semantics: no riscv-related issue found (no matching issues were found).

## 7. CI/CD Infrastructure

riscv64 CI does not exist. Files read at HEAD [59fa340](https://github.com/xiph/flac) (2026-10-28):

- .github/workflows/action.yml: push, pull_request; ubuntu-latest, macos-latest, windows-latest.
- cifuzz.yml: ubuntu-latest. distcheck.yml: ubuntu-24.04. msys2.yml: windows-latest. options.yml: ubuntu-latest.
- .gitlab-ci.yml: two jobs (autotools, cmake), image gcc:9, tag docker, no architecture selection, no QEMU.
- .travis.yml: arch arm64 and arch ppc64le (dist focal); no riscv64.
- Absent: Jenkinsfile, .cirrus.yml, .circleci.
- Case-insensitive grep for riscv, risc-v, rv64, qemu over .github, .gitlab-ci.yml and .travis.yml: no matches.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| GitHub Actions | Yes | No | No |
| Travis | No | Yes | No |
| QEMU or cross jobs | No | No | No |
| RISE runners | No | n/a | None found |

RISE: no RISE runner usage or funded work for FLAC found. riseproject.dev and its members page do not mention Xiph or FLAC; RISE blog posts were not checked [NEEDS VERIFICATION]. FLAC is not in the [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/) index (only soundfile, a libsndfile binding, is listed). Distro build farms (Launchpad) build riscv64 packages, but they are not upstream CI.

## 8. Distribution and Release Status

Upstream publishes no riscv64 binaries [NEEDS VERIFICATION: release assets not verified; tags 1.4.0 to 1.5.0 exist]. PyPI has no "flac" project (pypi.org/pypi/flac/json and /simple/flac/ do not exist), so no wheels. The RISE GitLab PyPI index has no flac package.

| Channel | Status | Source |
|---|---|---|
| Ubuntu 26.04 (resolute) riscv64 | flac, libflac14, libflac++11, libflac-dev, libflac++-dev, libflac-doc at 1.5.0+ds-5 | [Ubuntu ports index](http://ports.ubuntu.com/ubuntu-ports/dists/resolute/main/binary-riscv64/Packages.gz) |
| Ubuntu earlier | 1.4.3+ds-2.1ubuntu2 (noble), 1.3.3-1ubuntu0.1/0.2 (focal), 1.4.3+ds-2ubuntu1 (mantic) | [Launchpad build](https://launchpad.net/ubuntu/+source/flac/1.4.3+ds-2.1ubuntu2/+build/27973183) |
| Ubuntu ports pool | flac_1.5.0+ds-2_riscv64.deb | [mirror](https://mirrors.mit.edu/ubuntu-ports/pool/universe/f/flac) |
| Debian | libflac12 in the unofficial riscv64 port | [Debian ports mirror](https://packages-pkgmirror-csail.debian.org/sid/libflac12) |
| Arch Linux RISC-V | flac and flac-doc 1.5.0-1 | [archriscv repo](https://archriscv.felixc.at/repo/extra/) |
| Gentoo | media-libs/flac has ~riscv keyword | [Gentoo packages](https://packages.gentoo.org/packages/media-libs/flac) |
| openSUSE | flac package in openSUSE:Factory:RISCV | [OBS](https://build.openbuildservice.org/package/show/openSUSE:Factory:RISCV/flac?rev=26) |
| Arch AUR | android-riscv64-flac 1.5.0-1 (Android cross-build, a different artifact) | [AUR](https://aur.archlinux.org/packages/android-riscv64-flac) |

Discrepancy: the Ubuntu pool lists 1.5.0+ds-2 while the resolute index lists 1.5.0+ds-5; these are different revisions of the same upstream version, not a conflict. The Ubuntu soname is libflac14, newer than the libflac12t64 cited in older evidence. python3-flac does not exist in the resolute main or universe index.
What a user must do: install flac and libflac-dev from the distro (apt, pacman, emerge, zypper) on a riscv64 system, or build from source with CMake or autotools as above.

## 9. Dependencies

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| libogg | Ogg container for Ogg FLAC; optional (WITH_OGG=ON by default, -DWITH_OGG=OFF drops it) | Builds; packaged in Ubuntu 26.04 riscv64 (libogg0, libogg-dev 1.3.6-2) | Not verified | Released via Ubuntu 1.3.6-2 | 0 riscv issues in xiph/ogg; separate report may exist at project-reports/libogg.md (not checked) |
| libiconv | Charset conversion in the flac CLI tools only (HAVE_ICONV); optional. On Linux this is provided by glibc, which is part of libc6 | Builds (libc6 on riscv64; not queried in the archive) | Not verified | In libc6 | None found |
| Threads (pthread or C11 threads) | Multithreaded encoding (ENABLE_MULTITHREADING) | Builds (libc6) | Not verified | In libc6 | None found |

No other dependency exists: no JIT, crypto, numerics, external compression or custom allocator. Doxygen, graphviz and pandoc are needed only for docs (-DBUILD_DOCS=OFF). Data not available: dependency-graph status beyond the Ubuntu ports archive. libogg has no further dependencies identified; dependencies below that level were not examined [NEEDS VERIFICATION].

## 11. Known Bugs and Active Issues

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [642](https://github.com/xiph/flac/pull/642) | Introduce Risc-V Vector Intrinsic Support | Closed unmerged 2026-01-25 | n/a | RVV showed no gain on C908; no hardware or CI |
| [907](https://github.com/xiph/flac/pull/907) | Add initial RISC-V platform recognition | Closed unmerged 2026-06-10 | n/a | Author closed same day; no comments |
| [646](https://github.com/xiph/flac/issues/646) | Assessment of the difficulty in porting CPU architecture for flac | Closed as completed 2023-09-17 | n/a | Maintainer: "just compiles on RISC-V" |

The only issues and PRs in xiph/flac matching "riscv", "riscv64" or "risc-v" are these three (issues 1; PRs 2). There are no open RISC-V issues and no correctness bugs found, including NaN or floating-point issues. Not verified: quotations from issue and PR bodies are condensed, not verbatim [NEEDS VERIFICATION].

## 12. Objections and Upstream Blockers

- Stated objections (maintainer ktmf01, [PR 642](https://github.com/xiph/flac/pull/642)): runtime detection required; measured performance versus autovectorized C required; earlier ARM64 intrinsics were slower than plain C; code cannot be covered by existing CI or fuzzing; no RVV hardware to test.
- Technical blockers: the one benchmark shows no speedup; reviewer camel-cdr identified design problems (LMUL=8, fixed vl=4); PR 642 required Clang 16+ and at least 128-bit vectors.
- Organizational blockers: a single volunteer maintainer; no corporate sponsor; no riscv64 CI or hardware.
- Acceptance probability: no explicit rejection of RISC-V exists, and the maintainer's conditions (measured gain, test coverage) are stated. An assessment, not a sourced fact: a contribution that supplies riscv64 CI plus benchmarked RVV gains has a plausible path; one without them has been shown to stall for over two years.

## 13. Readiness Assessment

- **Color:** orange (downstream-only)
- **Release provider:** distro

Justification: upstream has no riscv64 CI. The five GitHub workflows (action, cifuzz, distcheck, msys2, options) run only on x86_64 ubuntu, macos and windows runners, and a grep for riscv in the tree finds nothing ([xiph/flac](https://github.com/xiph/flac), HEAD 59fa340, 2026-10-28). Ubuntu 26.04 and Arch RISC-V ship riscv64 builds of 1.5.0 ([Ubuntu ports index](http://ports.ubuntu.com/ubuntu-ports/dists/resolute/main/binary-riscv64/Packages.gz)), but the findings do not say whether those packages carry riscv64-specific patches; the skill's rule for unknown patch status is orange, not the yellow floor. The maintainer says it "just compiles on RISC-V" ([issue 646](https://github.com/xiph/flac/issues/646)).

Pending work that could change the grade:
- No open RISC-V work upstream. PR 642 (RVV intrinsics) was closed unmerged on 2026-01-25 as stale, with no hardware or CI to test it; a C908 benchmark showed RVV at 0.531 s against scalar 0.503 s. PR 907 (platform recognition) was closed unmerged by its author on 2026-06-10. No RISE involvement was found.
- A clean-distro-build yellow is likely if the Debian or Ubuntu packaging diff shows no riscv64 patches.
- A riscv64 CI job (QEMU or native, running the tests) would move it to blue. If upstream also published riscv64 artifacts it could reach green, but upstream releases are source tarballs.

## 14. Investment Analysis

Already covered by RISE or others: nothing found for FLAC. RISE has no FLAC work, runner usage or funding found; distros already build riscv64 packages. Effort figures below are the author's estimates, not sourced facts.

### 14.1 Functional Enablement

No functional gap exists. Remaining work is verification: diff the Debian and Ubuntu packaging for riscv64 patches (would settle yellow vs orange) and run the test suite (make check or ctest) on riscv64 hardware, since test results were not verified.

### 14.2 Performance Optimization

LPC autocorrelation and residual are the only hot kernels with SIMD elsewhere (x86, NEON). Any RVV work must first beat autovectorized C on real hardware; the only data point (C908, VLEN=128) showed a 5.6% loss. A rewrite addressing camel-cdr's review (vlmax, vslide1up, _rvv naming) could be benchmarked on RVV 1.0 boards (the reviewer offered an X60). This is lower priority because FLAC's value is lossless compression, not speed, and the maintainer calls the optimizations non-essential.

### 14.3 CI/CD Infrastructure

Add a riscv64 workflow (QEMU user-mode or native runner) building with CMake and running ctest. This is the step that moves the grade to blue and also answers the maintainer's "no CI" objection to future RVV code.

### 14.4 Ecosystem Enablement

Not applicable; no dependent package ecosystem requires enablement (libogg is already packaged).

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | Audit distro riscv64 patches; run upstream tests on riscv64 hardware | 1 | RISE or chip vendor | High |
| CI/CD | Upstream riscv64 CI job (QEMU or native) | 1-2 | Chip vendor with upstream maintainer | High |
| Performance | Benchmarked RVV rewrite of LPC kernels, hardware-validated | 4-8 | Chip vendor | Low |
| Functional | Reopen PR 907 style platform recognition | 0.5 | Community | Low |

## 15. References

- [xiph/flac repository](https://github.com/xiph/flac)
- [FLAC homepage](https://xiph.org/flac/)
- [PR 642: Introduce Risc-V Vector Intrinsic Support](https://github.com/xiph/flac/pull/642)
- [PR 907: Add initial RISC-V platform recognition](https://github.com/xiph/flac/pull/907)
- [Issue 646: Assessment of the difficulty in porting CPU architecture for flac](https://github.com/xiph/flac/issues/646)
- [Ubuntu ports resolute riscv64 main Packages index](http://ports.ubuntu.com/ubuntu-ports/dists/resolute/main/binary-riscv64/Packages.gz)
- [Launchpad build of flac 1.4.3+ds-2.1ubuntu2 (noble, riscv64)](https://launchpad.net/ubuntu/+source/flac/1.4.3+ds-2.1ubuntu2/+build/27973183)
- [Launchpad libflac12t64 oracular riscv64](https://answers.launchpad.net/ubuntu/oracular/riscv64/libflac12t64/1.4.3+ds-2.1ubuntu2)
- [Ubuntu ports pool for flac](https://mirrors.mit.edu/ubuntu-ports/pool/universe/f/flac)
- [Debian libflac12 (unofficial riscv64 port)](https://packages-pkgmirror-csail.debian.org/sid/libflac12)
- [Arch Linux RISC-V extra repository](https://archriscv.felixc.at/repo/extra/)
- [Gentoo media-libs/flac](https://packages.gentoo.org/packages/media-libs/flac)
- [openSUSE:Factory:RISCV flac](https://build.openbuildservice.org/package/show/openSUSE:Factory:RISCV/flac?rev=26)
- [AUR android-riscv64-flac](https://aur.archlinux.org/packages/android-riscv64-flac)
- [FFmpeg riscv flacdsp_init.c](https://lists.ffmpeg.org/doxygen/trunk/riscv_2flacdsp__init_8c_source.html)
- [RISE project](https://riseproject.dev/)
- [RISE members](https://riseproject.dev/members/)
- [RISE Python wheel builder](https://riseproject.gitlab.io/python/wheel_builder/)
