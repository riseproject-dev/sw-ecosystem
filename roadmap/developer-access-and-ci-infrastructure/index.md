---
title: Developer Access and CI Infrastructure
parent: Roadmap
nav_order: 2
---

# Developer Access and CI Infrastructure

Expand shared access to RISC-V virtual machines and physical devices, then connect that capacity to the CI, packaging, and distribution systems developers already use. This is multiplier infrastructure: improvements here remove recurring hardware-access and validation barriers across the full roadmap.

![The developer tooling journey](/assets/img/developer-tooling-journey.png)

## RISC-V Developer Cloud

In partnership with RISC-V International, the RISC-V Developer Cloud provides remote access to RISC-V compute and test hardware. Its virtual-machine service supports interactive SSH development, CI, testing, workload validation, AI-agent workloads, and similar uses. Its physical-device service is intended for Yocto CI, AOSP CI, KernelCI, selected RTOS projects, and other systems that require real boards, including API-driven provisioning, flashing, power control, console capture, scheduling, and recovery.

The detailed roadmap reports fragmented capacity across vendors and regions and a substantial gap between current Board Farm capacity and the 2027 target of 1,000 to 4,000 cores. Physical-device automation is also inconsistent, with remote flashing, power control, and Labgrid support not uniformly available. Expansion therefore requires capacity planning, hardware partnerships, reliable regional integration, reproducible environments, and service operations in addition to software engineering.

The 2027 objective is to expand reliable VM and physical-device capacity, simplify access for developers and CI systems, and integrate priority upstream test systems. QEMU remains an important deterministic fallback for projects without native hardware, but it does not replace validation on physical systems and has its own KVM, IOMMU, breakpoint, and CI gaps to resolve.

**Priority services:** RISC-V Developer Cloud VM service, Board Farm, [OpenStack]({{ '/project-reports/openstack.html' | relative_url }}), KernelCI, AOSP CI, [Yocto CI]({{ '/project-reports/yocto-project.html' | relative_url }}), RTOS CI, Labgrid, board automation, and API-based device management.

## RISC-V CI/GitHub Runners

RISC-V CI and GitHub runners turn hardware capacity into routine upstream validation. Many projects currently cross-compile without executing tests, depend on QEMU alone, or have no required RISC-V presubmit coverage. This allows architecture-specific regressions to merge and leaves release artifacts untested on the systems where users will run them.

The detailed roadmap calls for native GitHub Actions runners, stronger CNCF/Prow integration, and direct QEMU investment. The distinction between CI systems matters: projects such as etcd use Prow and cannot automatically benefit from GitHub Actions-focused capacity. Runners must therefore be offered through the interfaces priority projects actually use, with enough reliability and hardware diversity to support presubmit tests, release validation, and regression investigation.

The 2027 objective is to provide maintained native runners, connect them to priority upstream projects, execute tests rather than only build software, and establish clear ownership for failures and capacity. CI results should record the relevant hardware and software configuration so they can support upstream review and reproducible readiness claims.

## Registries: PyPI, npm, Maven, Docker Official Images

Package registries are the delivery layer through which many developers experience architecture support. A source tree that builds on RISC-V does not provide a usable deployment path when normal installation commands cannot obtain a tested binary artifact. Registry work should bridge immediate availability gaps while moving projects toward publication through their regular upstream release processes.

PyPI work is active and measurable. The RISC-V Wheels Dashboard tracks the 15,000 most-downloaded Python packages, including 2,076 packages with native extensions that need architecture-specific wheels. As of November 18, 2026, 1,506 of those extension packages had a usable `riscv64` wheel on PyPI or the RISE Python Package Index, while 519 remained unavailable. Native RISC-V runners build and test wheels, reviewed changes publish immutable artifacts with recorded hashes, and automation tracks new releases, yanked versions, and packages that can be retired from the RISE index after upstream begins publishing its own wheel.

The PyPI objective is to keep closing high-impact wheel gaps while upstreaming architecture support, CI, and release changes. The RISE index is a transitional delivery channel, not the final destination: success means that normal upstream releases publish tested `riscv64` wheels directly on PyPI. Installability must also remain distinct from optimization, since a working scalar wheel can still need vector kernels, tuned dependencies, and performance qualification.

npm and Maven are in the plan but have not yet been assessed, and work has not started. Their current artifact coverage, native dependency gaps, CI requirements, and appropriate 2027 outcomes must be established before implementation commitments are made.

**Reference:** [Python on RISC-V: 1500 Packages and Counting](https://riseproject.dev/2026/11/23/python-on-risc-v-1500-packages-and-counting/).

## Distributions: conda-forge

conda-forge is an important delivery path for Python, scientific-computing, data-analytics, and AI packages whose dependency graphs extend beyond a single wheel. The detailed roadmap identifies the same underlying constraint seen in PyPI work: insufficient native CI capacity and hardware diversity, rather than one isolated package defect.

The 2027 objective is to establish reliable `riscv64` build and test capacity for selected conda-forge packages, prioritize foundational dependencies such as CPython, NumPy, libffi, and numba, and validate complete environments used by roadmap workloads. Work should follow conda-forge's normal recipe and review processes, with architecture-specific patches upstreamed where possible instead of accumulating an indefinitely maintained parallel distribution.
