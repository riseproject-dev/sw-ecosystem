---
title: msgspec
parent: Project Reports
color: green
dependencies:
  - name: Python
    relation: runtime-dependency
    criticality: critical
  - name: setuptools
    relation: build-dependency
    criticality: critical
  - name: setuptools-scm
    relation: build-dependency
    criticality: critical
  - name: glibc
    relation: runtime-dependency
    criticality: critical
  - name: musl
    relation: runtime-dependency
    criticality: optional
  - name: pytest
    relation: test-dependency
    criticality: optional
  - name: PyYAML
    relation: runtime-dependency
    criticality: optional
  - name: tomli
    relation: runtime-dependency
    criticality: optional
  - name: tomli-w
    relation: runtime-dependency
    criticality: optional
---

{% include dependency-graph.html slug="dependencies" subset="msgspec" %}

# msgspec

**Author:** Ludovic Henry <git@ludovic.dev><br/>
**Date:** 2026-12-04<br/>
**Readiness:** green<br/>
**Scope:** RISC-V (riscv64/linux) support status for msgspec<br/>
**Audience:** Technical leadership, resource allocation strategy<br/>
**Verification policy:** Every claim is cross-referenced to a primary upstream source. Items that could not be verified against a second source are marked [NEEDS VERIFICATION].<br/>

## 1. Project Overview

msgspec is a Python serialization and validation library. It is a single C extension (`msgspec._core`, built from `src/msgspec/_core.c`, 23,580 lines) plus Python modules, built with setuptools (`setuptools>=80`, `setuptools-scm>=8`, `requires-python >=3.10`). The extension links only libm on non-Windows. There are no vendored libraries, no JIT, no SIMD intrinsics and no assembly files. Float formatting and parsing use `ryu.h` and `atof.h` in portable C. The license is BSD-3-Clause (copyright Jim Crist-Harif, 2021).

Repository location: the project moved from `jcrist/msgspec` to [msgspec/msgspec](https://github.com/msgspec/msgspec) (commit "Update repo references (#1045)", 2026-06-10). projects.yml still points at the old URL and should be updated.

Governance: community-maintained. No foundation membership (no NumFOCUS, PSF or Linux Foundation mention in README.md, pyproject.toml or .github). No MAINTAINERS, CODEOWNERS, GOVERNANCE.md or FUNDING.yml. Created 2021-01-25 by Jim Crist-Harif (724 of 1054 commits, only 5 commits since 2024-12). pyproject.toml lists maintainers: "The msgspec community", Ofek Lev, Nikita Sobolev (sobolevn), Janek Nouvertne (provinzkraut) and Tseluiko Aleksandr. No company affiliation is stated for any of them in the repository, and no corporate maintainers were identified. Commits over the last 12 months: sobolevn 55, dependabot 34, Tseluiko Aleksandr 32, Janek Nouvertne 18, Ofek Lev 15. Ofek Lev drives repository and CI infrastructure.

Release cadence: 0.21.1 (2026-04-13), 0.22.0 (2026-09-29), 0.23.0 (2026-11-28). The project is actively maintained.

Community stance on new ports: an outside contributor's riscv64 PR was merged and later maintained by the same contributor. Pyodide/Emscripten and CPython 3.15 free-threaded wheels were added in the same period. Maintainers pushed back on CI cost (see Section 12).

## 2. Port History and Upstreaming Timeline

| Date | Event | Source |
|---|---|---|
| 2026-03-11 | Issue #986 opened by gounthar requesting a riscv64 wheel. A source build takes about 2 minutes on a 1.6 GHz SoC. A cp313 wheel was built on a BananaPi F3 (SpacemiT K1). | [Issue 986](https://github.com/msgspec/msgspec/issues/986) |
| 2026-03-12 | PR #987 opened by Bruno Verachten (gounthar), initially using QEMU. | [PR 987](https://github.com/msgspec/msgspec/pull/987) |
| 2026-04-11 | PR switched from QEMU to native RISE `ubuntu-24.04-riscv` runners after review concerns on build time. | [PR 987](https://github.com/msgspec/msgspec/pull/987) |
| 2026-06-16 | ofek installed the RISE GitHub App. | [PR 987](https://github.com/msgspec/msgspec/pull/987) |
| 2026-06-22 | PR #987 merged via merge queue (commit 34ead0a). Issue #986 closed. | [PR 987](https://github.com/msgspec/msgspec/pull/987) |
| 2026-06-23 | RISE tracker python-wheels#16 "msgspec riscv64 support" opened by threexc. | [python-wheels#16](https://github.com/riseproject-dev/python-wheels/issues/16) |
| 2026-08-11 | 0.22.0 release CI failed on cp310-musllinux_riscv64 (`which uv` failed). PR #1146 bumped cibuildwheel to 4.2.0 and was merged. | [Issue 1134](https://github.com/msgspec/msgspec/issues/1134), [PR 1146](https://github.com/msgspec/msgspec/pull/1146) |
| 2026-09-11 | PR #1174 merged: full wheel matrix built weekly. Issue #1150 closed. | [PR 1174](https://github.com/msgspec/msgspec/pull/1174), [Issue 1150](https://github.com/msgspec/msgspec/issues/1150) |
| 2026-09-29 | 0.22.0 published to PyPI with 16 riscv64 wheels (upload 2026-09-29T14:12 UTC). | [PyPI JSON API](https://pypi.org/pypi/msgspec/json) |
| 2026-09-30 | RISE retired its own msgspec wheels via python-wheels PR #2513. | [PR 2513](https://github.com/riseproject-dev/python-wheels/pull/2513) |
| 2026-11-28 | 0.23.0 released with 16 riscv64 wheels. | [PyPI JSON API](https://pypi.org/pypi/msgspec/json) |

Key contributors: Bruno Verachten (gounthar, author of #987, #1146), Ofek Lev (reviewer, merged #987, RISE App install), Siyet and provinzkraut (reviewers), sobolevn (release manager), Yasser Ameur (author of #1174; the PR page author field was not verified, so this attribution rests on the repository git log) [NEEDS VERIFICATION]. Organization affiliations are not stated in the sources.

Is it fully upstream? Yes. All riscv64 work is merged in upstream main. The first riscv64 commit is 34ead0a (author Bruno Verachten, 2026-06-22). No earlier commit mentions riscv.

Discrepancies:
- The docs/changelog.md line 141 ("Publish Linux `riscv64` wheels ({pr}`987`)") is ambiguous about whether it sits in the 0.23.0 section or in an unreleased section. PyPI shows riscv64 wheels first in 0.22.0 (upload 2026-09-29); a 0.22.0 changelog entry is reported but not verified [NEEDS VERIFICATION]. PyPI is the primary evidence; the first release with riscv64 wheels is 0.22.0.
- The PR #1146 page said a later changelog PR (#1171) dated 0.22.0 as 2026-08-11 and that the tag was deleted after the upload failed. PyPI upload_time is 2026-09-29, which matches issue #1134 closing on 2026-09-29. The PyPI date is used here.

## 3. Upstream Support Tier

There is no formal tier or platform support policy (no PLATFORMS.md, SUPPORT.md or docs/platforms). Implicit support is shown by CI and published wheels.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Formal tier | None documented | None documented | None documented |
| Wheel CI runner | ubuntu-latest | ubuntu-24.04-arm | ubuntu-24.04-riscv (native) |
| Unit tests on wheel | Yes | Yes | Yes |
| PR gating | Always | Always | Only with `build-riscv64` label |
| Runs on push to main, release, weekly | Yes | Yes | Yes |
| PyPI wheels | manylinux and musllinux | manylinux and musllinux | manylinux_2_31/2_39 and musllinux_1_2, since 0.22.0 |
| Release-blocking | Yes | Yes | Yes (a musllinux riscv64 failure blocked the 0.22.0 release run) |

riscv64 is the only target gated by an opt-in PR label. That suggests lower priority for CI cost, but this is inference [NEEDS VERIFICATION].

Note: the general `test` job in ci.yml runs only on ubuntu-latest (x86) for Python 3.10 to 3.15. Wheel tests are the only riscv64 test coverage.

## 4. Technical Architecture and RISC-V-Specific Subsystems

msgspec has no architecture-specific source code. A case-insensitive grep of a clone at HEAD 6b279c5 (2026-12-03) found no `.S`, `.s` or `.asm` files, no x86 or ARM intrinsics (immintrin, arm_neon, SSE, AVX), and no `__riscv` guards. The only arch-macro hits are MSVC-only: `atof.h:104` (`_M_X64`, `_M_ARM64`, `_M_IA64`), `ryu.h:386` (`_M_IX86`, `_M_ARM`) and `ryu.h:392` (`_M_X64`). The only inline asm is a generic empty `__asm volatile("":"=m"(x)::)` at `_core.c` line 39. There are 0 TODO/FIXME/"not implemented" matches in `src/msgspec/*.c`.

| Component | amd64 | arm64 | riscv64 | Quality |
|---|---|---|---|---|
| Core encode/decode (`_core.c`) | Portable C | Portable C | Portable C | Scalar, complete |
| Float formatting/parsing (ryu.h, atof.h) | Portable (`__int128` or generic fallback) | Same | Same | Scalar, complete |
| SIMD paths | None | None | None | Not a riscv64 gap |
| Hand-tuned assembly | None | None | None | Not a riscv64 gap |
| JIT | None | None | None | n/a |
| Crypto/compression | None in project | None | None | n/a |

Whether RVV or other vector extensions would speed up msgspec was not assessed. No ISA extension beyond the base riscv64 ABI is required by the sources; manylinux_2_39 and musllinux_1_2 tags are the only target constraints visible.

## 5. Build System, Cross-Compilation, and Toolchain

Build system: setuptools (`setuptools.build_meta`) with `setuptools>=80` and `setuptools-scm>=8`. There is no CMake, configure, Dockerfile for riscv64, toolchain file or QEMU setup. `setup.py` has no riscv-specific code. Its only arch-specific logic is a 32-bit Windows rejection and `-flto=thin` on darwin arm64. Environment toggles `MSGSPEC_SANITIZE`, `MSGSPEC_COVERAGE` and `MSGSPEC_DEBUG` are not needed for riscv64.

Commands (inferred from pyproject.toml, not documented by the project) [NEEDS VERIFICATION]:
- `pip install msgspec` (riscv64 wheel exists)
- From a checkout: `uv build` or `python -m build`

CI wheel build (build-wheels.yml):
`uvx --from cibuildwheel==4.2.0 cibuildwheel --config-file .cibuildwheel.toml --output-dir wheelhouse "${PACKAGE_DIR}"` with `CIBW_ARCHS=riscv64`, and `CIBW_SKIP='*-musllinux_*'` unless `build-all` is true.

Toolchain versions: no GCC or Clang minimum is stated anywhere in the repository (grep for gcc, clang, C11 and stdatomic found only the Windows `/std:c11` flags). Data not available: compiler version inside the cibuildwheel riscv64 images. Wheel tags give glibc `manylinux_2_31_riscv64.manylinux_2_39_riscv64` and musl `musllinux_1_2_riscv64`.

Cross-compilation: Data not available. docs/install.rst covers pip, conda, optional extras and GitHub installs only. QEMU: not used in the final design (no qemu references in the repository). The initial PR #987 used QEMU and was changed to native runners.

Known build failure: 0.22.0 release run failed on cp310-musllinux_riscv64 with `Command ['which', 'uv'] failed with code 1`. Cause: pypa/manylinux#1969 stopped skipping the uv install in the musllinux riscv64 image, and cibuildwheel 4.1.0 pinned image 2026.06.04-1 without uv, while `build-frontend = "build[uv]"` needs uv. Fixed by PR #1146 (cibuildwheel 4.2.0, image 2026.08.04-1). See [PR 1146](https://github.com/msgspec/msgspec/pull/1146).

Note: PR #987 discussion said the build frontend was overridden to pip at one point; the current .cibuildwheel.toml uses `build[uv]`.

## 6. Feature Coverage and Gap Analysis vs arm64 and amd64

| Feature | amd64 | arm64 | riscv64 |
|---|---|---|---|
| JSON, MessagePack, YAML, TOML encode/decode | Yes | Yes | Yes (same C code) |
| Struct, validation | Yes | Yes | Yes |
| Python 3.10 to 3.15 incl. free-threaded (cp314t, cp315t) | Yes | Yes | Yes (8 CPython tags) |
| manylinux wheel | Yes | Yes | Yes |
| musllinux wheel | Yes | Yes | Yes |
| Pre-release wheel testing on every PR | Yes | Yes | Label only |

Functional gaps: none identified. Performance gaps: no runtime benchmark for msgspec on riscv64 exists in the sources, and no riscv64 vs arm64 comparison was found. In PR #987, CodSpeed reported no performance change across 47 benchmarks, but that is a CI-regression measure on the PR's change and not a riscv64 benchmark. Data not available: riscv64 runtime throughput.

Security hardening gaps: Data not available: no hardening configuration beyond `-g0` is documented. NaN and floating-point semantics: no riscv64 NaN or floating-point issue was found in the GitHub web issue search. Not verified: a targeted issue search for NaN and floating-point reports [NEEDS VERIFICATION]. The unit tests (6000+ per interpreter) passed on riscv64 hardware and on the native runner; see Section 7.

## 7. CI/CD Infrastructure

riscv64 CI exists. Source: [build-wheels.yml](https://github.com/msgspec/msgspec/blob/main/.github/workflows/build-wheels.yml) and [ci.yml](https://github.com/msgspec/msgspec/blob/main/.github/workflows/ci.yml) at HEAD 6b279c5.

- Matrix entry (lines 31-34): `target: Linux (riscv64)`, `os: ubuntu-24.04-riscv`, `archs: riscv64`, `required-label: build-riscv64`.
- Runner: `ubuntu-24.04-riscv`, a native riscv64 runner supplied by RISE (ofek installed the RISE GitHub App 2026-06-16). Hardware model of the runner: Data not available. Additional validation was done on a SpacemiT K1 board (BananaPi F3).
- Tests: `.cibuildwheel.toml` sets `test-command = "pytest {project}/tests/unit"` and `test-groups = ["test-unit"]`. Tests run on each built wheel.
- Triggers (ci.yml): push to main; pull_request to main (opened, synchronize, reopened, labeled, unlabeled, with path filters); release published; weekly schedule `17 4 * * 1`. `build-all` is true for release and schedule.
- Gating: an `exclude` rule skips riscv64 on pull_request events without the `build-riscv64` label. On push, release and schedule, it runs. The exclude logic was read but not executed [NEEDS VERIFICATION].
- manual-profile.yml (workflow_dispatch) calls build-wheels.yml without build-all, so riscv64 manylinux wheels are built there.
- PyPI upload: the `upload-pypi` job runs on release and merges all `artifact-*` artifacts, so riscv64 wheels are included.

Timing (from PR #987): the final re-run took 67 min 28 s for 12 wheels including musllinux with tests, about 5 to 6 minutes of build plus about 1 min 15 s of tests per interpreter, more than 6000 tests per interpreter, 0 failures. A SpacemiT K1 run of cp312 manylinux_2_39 reported 6239 passed and 49 skipped. The longest existing release job was 6:15 (ubuntu aarch64). Final matrix run on the native runner: 6 wheels (cp310 to cp314, cp314t) passed.

| Aspect | amd64 | arm64 | riscv64 |
|---|---|---|---|
| Runner | ubuntu-latest | ubuntu-24.04-arm | ubuntu-24.04-riscv |
| Native | Yes | Yes | Yes |
| Tests run | Yes | Yes | Yes |
| Every PR | Yes | Yes | Label only |
| Weekly full build | Yes | Yes | Yes |

## 8. Distribution and Release Status

PyPI (primary): riscv64 wheels are present in 0.22.0 (2026-09-29) and 0.23.0 (latest, 2026-11-28), 16 per release: cp310, cp311, cp312, cp313, cp314, cp314t, cp315, cp315t, each as manylinux and musllinux. Versions 0.21.1, 0.21.0, 0.20.0 and 0.2.0 have none. Example: `msgspec-0.23.0-cp313-cp313-manylinux_2_31_riscv64.manylinux_2_39_riscv64.whl` and `msgspec-0.23.0-cp313-cp313-musllinux_1_2_riscv64.whl`. An sdist is also published. See [msgspec 0.23.0 files](https://pypi.org/project/msgspec/0.23.0/#files).

RISE wheel index (legacy): [RISE wheel builder](https://riseproject.gitlab.io/python/wheel_builder/packages/msgspec.html) lists 0.19.0 and 0.20.0 (the page marks 0.20.0 latest); the GitLab simple index also has 0.21.1. These are manylinux only and have no 0.22.0 or 0.23.0 wheels. The RISE python-wheels build was retired 2026-09-30 by [PR 2513](https://github.com/riseproject-dev/python-wheels/pull/2513). The GitLab page was not updated for the deprecation. Discrepancy: `docs/packages/msgspec.yaml` on main is reported to show `deprecated: null`, conflicting with PR #2513; it may be stale [NEEDS VERIFICATION].

Ubuntu 26.04 (resolute): `python3-msgspec 0.20.0-2build1` is Published for riscv64 per the Launchpad API. A separate packages.ubuntu.com search also listed riscv64. This is older than the first upstream riscv64 wheel. In the development series, 0.22.0-2 was seen on amd64, armhf, ppc64el and s390x; riscv64 not confirmed.

Other channels: Arch Linux RISC-V status: Data not available. Gentoo `dev-python/msgspec` lists 0.21.1, riscv keyword unconfirmed [NEEDS VERIFICATION]. Third-party: [gounthar/riscv64-python-wheels](https://github.com/gounthar/riscv64-python-wheels) has earlier 0.21.0 and 0.21.1 cp313 wheels. GitHub release assets: Assets 2 shown for 0.23.0, 0.22.0 and 0.21.1, probably only source archives. Not verified: the release asset list [NEEDS VERIFICATION].

What a user must do: on riscv64 Linux with glibc 2.39 or newer (manylinux_2_39 tag) or musl 1.2, run `pip install msgspec`. Python 3.10 to 3.15 are covered. For older glibc than 2.39 (the wheel's tag lists manylinux_2_31 and manylinux_2_39 together), compatibility was not tested; use the sdist build (about 2 minutes on a 1.6 GHz SoC per issue #986) [NEEDS VERIFICATION].

## 9. Dependencies

msgspec has no mandatory runtime Python dependencies. Optional extras: `toml` (tomli for Python < 3.11, tomli-w) and `yaml` (PyYAML). Data not available: dependency graph data.

| Name | Role | riscv64 build | riscv64 test | riscv64 release | Community |
|---|---|---|---|---|---|
| Python | Runtime-dependency, critical (CPython and C-API) | python3-dev is listed for riscv64 on packages.ubuntu.com, not confirmed in resolute [NEEDS VERIFICATION] | Not checked | Not checked | See project-reports/python.md |
| setuptools | Build-dependency, critical (`>=80`) | Pure Python. Data not available: riscv64 status was not checked | Not checked | Not checked | Not checked |
| setuptools-scm | Build-dependency, critical (`>=8`) | Pure Python. Data not available: riscv64 status was not checked | Not checked | Not checked | Not checked |
| glibc | Runtime-dependency, critical (libm linked by `_core.c`) | Part of the base system. Wheels tagged manylinux_2_31/2_39 riscv64 | Wheel tests pass in the cibuildwheel image | Shipped | n/a |
| musl | Runtime-dependency, optional (libm for musllinux) | Wheels tagged musllinux_1_2_riscv64 | Wheel tests run in CI on release and weekly | Shipped | n/a |
| pytest | Test-dependency, optional | Used on the riscv64 runner via `test-unit` group | Runs in CI | n/a | Not checked |
| PyYAML | Runtime-dependency, optional (yaml extra) | Not confirmed (Ubuntu listing only). Also in `test-unit` group, installed on the riscv64 runner | Runs within msgspec tests | Not checked | No project report exists |
| tomli | Runtime-dependency, optional (Python < 3.11 only) | Pure Python. Also in `test-unit` group | Runs within msgspec tests | Not checked | Not checked |
| tomli-w | Runtime-dependency, optional | Pure Python. Also in `test-unit` group | Runs within msgspec tests | Not checked | Not checked |
| cibuildwheel 4.2.0 (indirect, build infrastructure) | Wheel build tool | Runs on ubuntu-24.04-riscv | Fixed musllinux riscv64 issue in 4.2.0 | Pinned inline, not tracked by Dependabot (per issue #1150) | Not applicable |
| libyaml (indirect, via PyYAML) | Optional C accelerator | Not checked | Not checked | Not checked | No project report exists |

Native, JIT, SIMD, crypto or numerics dependencies: none (single C file, libm and the CPython C-API only). The test-unit group also includes attrs, coverage and msgpack; their riscv64 status was not checked.

## 11. Known Bugs and Active Issues

No open riscv64 issues or PRs were found. The GitHub web issue search for riscv, risc-v and riscv64 returned 7 items, all closed or merged. Absence rests on the GitHub web issue search and a grep of the repository; not verified through any other source [NEEDS VERIFICATION]. No NaN or floating-point riscv64 item was found.

| ID | Title | Status | Severity | Notes |
|---|---|---|---|---|
| [#986](https://github.com/msgspec/msgspec/issues/986) | Add riscv64 (linux_riscv64) wheel to PyPI releases | Closed 2026-06-22 | Feature | Resolved by #987 |
| [#1134](https://github.com/msgspec/msgspec/issues/1134) | New release: 0.22.0 | Closed 2026-09-29 | Release blocker (resolved) | cp310-musllinux_riscv64 failed on missing uv; also a PyPI trusted-publisher mismatch after the repo transfer, unrelated to riscv64 |
| [#1150](https://github.com/msgspec/msgspec/issues/1150) | musllinux wheels only build on release | Closed 2026-09-11 | Process | Fixed by #1174 |
| [PR #1146](https://github.com/msgspec/msgspec/pull/1146) | Bump cibuildwheel to 4.2.0 | Merged 2026-08-11 | Fix | Commit 1ce4481 per the PR page |
| [PR #1174](https://github.com/msgspec/msgspec/pull/1174) | Build the full wheel matrix weekly | Merged 2026-09-11 | CI | Commit 0830fd1 per the PR page; 27 of 28 checks passed, the failed one not named |

Correctness bugs: none known for riscv64.

## 12. Objections and Upstream Blockers

Stated objections (PR #987):
- Siyet (2026-04-11): CI time under emulation, test coverage, CI cost needing sign-off from jcrist or ofek.
- provinzkraut (2026-04-26): skeptical unless build time dropped; suggested splitting the matrix per Python version.
- ofek (2026-04-26): riscv64 should run on releases only, or opt-in on PRs.
- gounthar raised concern about CI budget if run on every PR.

Resolution: native RISE runners, the `build-riscv64` label gate and release-time builds. ofek approved and merged on 2026-06-22. No direct comment from jcrist is shown.

Technical blockers: none open. Organizational blockers: none open. The RISE runner dependency is an operational risk: the riscv64 job depends on the `ubuntu-24.04-riscv` runner from RISE (inference [NEEDS VERIFICATION]). Acceptance probability: not applicable, as the port is merged and shipping in two releases.

## 13. Readiness Assessment

- **Color:** green
- **Release provider:** upstream
- **Optimization-purpose project:** no

msgspec ships a compiled C extension, but upstream CI builds and tests riscv64 natively. [build-wheels.yml](https://github.com/msgspec/msgspec/blob/main/.github/workflows/build-wheels.yml) has a "Linux (riscv64)" entry on the native ubuntu-24.04-riscv runner, and [.cibuildwheel.toml](https://github.com/msgspec/msgspec/blob/main/.cibuildwheel.toml) runs `pytest tests/unit`. Upstream publishes riscv64 manylinux and musllinux wheels to PyPI, first in 0.22.0 (2026-09-29) and current in [0.23.0](https://pypi.org/project/msgspec/0.23.0/#files). The value is generic portable C with no arch-specific SIMD or asm, so the optimization modifier does not apply. The job runs on push to main, weekly, release and labeled PRs, and is skipped on unlabeled PRs; this gating does not change the grade.

Evidence comes from the repository at HEAD 6b279c5 (2026-12-04) and the PyPI JSON API. Merge and release facts for PRs #987, #1146 and #1174 come from the github.com pages.

Pending work that could change the grade: none open. Related merged work: PR #987 (merged 2026-06-22), PR #1146 (merged 2026-08-11) and PR #1174 (merged 2026-09-11). RISE retired its own msgspec riscv64 wheels on 2026-09-30 via python-wheels PR #2513 because upstream now ships them. RISE also supplies the ubuntu-24.04-riscv runner. Ubuntu 26.04 packages python3-msgspec 0.20.0 for riscv64 as a secondary channel. projects.yml should point at the new repository URL.
## 14. Investment Analysis

RISE prior work: RISE built and published msgspec riscv64 wheels (0.19.0, 0.20.0, 0.21.1) in its wheel builder, supplied the native runner and then retired its build on 2026-09-30. No RISE funding for msgspec itself and no RISE project naming msgspec was found. Not verified: RISE blog posts, so a blog mention is not ruled out. Effort estimates below are judgment, not sourced [NEEDS VERIFICATION].

### 14.1 Functional Enablement

None required. All code is portable C, wheels build and tests pass natively, and the port is merged.

### 14.2 Performance Optimization

No riscv64 benchmark exists. A baseline riscv64 vs arm64 measurement is the only sensible first step. No SIMD paths exist on any architecture, so vectorization would be new work for all architectures, not a riscv64 gap.

### 14.3 CI/CD Infrastructure

Keep the RISE `ubuntu-24.04-riscv` runner available to msgspec, since the job depends on it. Consider whether the `build-riscv64` label gating on PRs should be relaxed; maintainers chose label gating for cost reasons (about 67 minutes in the benchmark run).

### 14.4 Ecosystem Enablement

Section 10 is omitted: msgspec is a library with no dependent plugin ecosystem that must be enabled. Downstream consumers exist (for example vllm riscv64 support was blocked by python-wheels#16, now closed), but they are tracked in their own reports.

### 14.5 Summary Table

| Area | Work Item | Effort (person-weeks) | Owner | Priority |
|---|---|---|---|---|
| Functional | None required | 0 | n/a | Low |
| Performance | Measure riscv64 vs arm64 throughput baseline | 1 | Chip company or RISE | Low |
| CI/CD | Keep native riscv64 runner supplied for msgspec | Ongoing | RISE | Medium |
| CI/CD | Update projects.yml to msgspec/msgspec and link this report | Under 1 | Ecosystem maintainers | Low |
| Ecosystem | Retire stale RISE GitLab msgspec page and mark deprecated | Under 1 | RISE | Low |

## 15. References

- [msgspec repository (msgspec/msgspec)](https://github.com/msgspec/msgspec)
- [build-wheels.yml](https://github.com/msgspec/msgspec/blob/main/.github/workflows/build-wheels.yml)
- [ci.yml](https://github.com/msgspec/msgspec/blob/main/.github/workflows/ci.yml)
- [.cibuildwheel.toml](https://github.com/msgspec/msgspec/blob/main/.cibuildwheel.toml)
- [Issue 986: Add riscv64 wheel to PyPI releases](https://github.com/msgspec/msgspec/issues/986)
- [PR 987: add riscv64 to Linux wheel build matrix](https://github.com/msgspec/msgspec/pull/987)
- [Issue 1134: New release 0.22.0](https://github.com/msgspec/msgspec/issues/1134)
- [PR 1146: Bump cibuildwheel to 4.2.0](https://github.com/msgspec/msgspec/pull/1146)
- [Issue 1150: musllinux wheels only build on release](https://github.com/msgspec/msgspec/issues/1150)
- [PR 1174: Build the full wheel matrix weekly](https://github.com/msgspec/msgspec/pull/1174)
- [Commit 34ead0a (PR 987 merge)](https://github.com/msgspec/msgspec/commit/34ead0a)
- [msgspec changelog](https://msgspec.dev/changelog)
- [msgspec GitHub releases](https://github.com/msgspec/msgspec/releases)
- [msgspec on PyPI (JSON API)](https://pypi.org/pypi/msgspec/json)
- [msgspec 0.23.0 files on PyPI](https://pypi.org/project/msgspec/0.23.0/#files)
- [RISE wheel builder: msgspec page](https://riseproject.gitlab.io/python/wheel_builder/packages/msgspec.html)
- [RISE wheel builder GitLab package index](https://gitlab.com/api/v4/projects/56254198/packages/pypi/simple/msgspec/)
- [riseproject-dev/python-wheels issue 16](https://github.com/riseproject-dev/python-wheels/issues/16)
- [riseproject-dev/python-wheels PR 2513: msgspec deprecate our wheel](https://github.com/riseproject-dev/python-wheels/pull/2513)
- [python-wheels commit cf35a2d](https://github.com/riseproject-dev/python-wheels/commit/cf35a2d0a2e183c244a3578102bf40d418e6d283)
- [python-wheels docs/packages/msgspec.yaml](https://github.com/riseproject-dev/python-wheels/blob/48e779f5862098b5503beb4190b8db8a9c11bdeb/docs/packages/msgspec.yaml)
- [Ubuntu package search: msgspec (resolute)](https://packages.ubuntu.com/search?keywords=msgspec&suite=resolute&searchon=names&section=all)
- [Launchpad: msgspec source package in resolute](https://api.launchpad.net/devel/ubuntu/resolute/+source/msgspec)
- [Arch Linux RISC-V package search](https://archriscv.felixc.at/?q=msgspec)
- [Gentoo dev-python/msgspec](https://packages.gentoo.org/packages/dev-python/msgspec)
- [gounthar/riscv64-python-wheels](https://github.com/gounthar/riscv64-python-wheels)
- [RISE project home](https://riseproject.dev)
- [RISE members](https://riseproject.dev/members/)
