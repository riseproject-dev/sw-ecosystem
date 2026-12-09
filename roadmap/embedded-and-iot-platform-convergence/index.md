---
title: Embedded and IoT Platform Convergence
parent: Roadmap
nav_order: 4
---

# Embedded and IoT Platform Convergence

Reduce avoidable fragmentation across embedded and IoT systems while preserving legitimate differences in cores, extensions, privilege models, operating systems, and board environments. RISE will work with standards bodies and upstream communities to implement and test selected platform classes rather than define those classes unilaterally.

## Embedded Platform Baselines

Embedded RISC-V systems vary in memory capacity, privilege modes, extension sets, accelerators, protection mechanisms, and operating environments. Explicit platform classes can make portability assumptions testable and give toolchains, operating systems, middleware, and CI systems a shared target without implying that every embedded system should be identical.

The detailed roadmap shows why a baseline is needed. Zephyr, FreeRTOS, RT-Thread, embedded Linux, security components, and edge-AI runtimes currently expose different architecture assumptions and uneven test coverage. Some gaps concern `riscv64`, while major product needs remain on `riscv32`; those environments must not be treated as interchangeable.

The 2027 objective is to agree on initial classes with members, relevant standards organizations, and upstream communities; select representative hardware; document toolchain, ABI, privilege, protection, and runtime assumptions; and continuously test reference configurations. Each baseline should state where software portability is expected, where platform-specific adaptation remains necessary, and which evidence demonstrates compatibility.

## RTOS and Embedded Operating Systems

RTOS and embedded operating systems provide the runtime foundation for a large share of RISC-V products. Zephyr and FreeRTOS are principal convergence points, with ThreadX, NuttX, RT-Thread, embedded C libraries, and architecture test suites extending coverage across product requirements.

The detailed roadmap identifies substantial implementation and validation gaps. Zephyr has no RVV support in its RISC-V architecture code and depends on limited reviewer capacity for important changes. FreeRTOS has neither `riscv64` CI nor a PMP/MPU memory-isolation implementation. RT-Thread has an SMP specification violation and does not preserve vector registers during context switches. These are correctness and security issues, not only performance opportunities.

The 2027 objective is to establish reproducible configurations aligned with selected platform baselines; implement missing context, interrupt, timer, atomic, SMP, memory-protection, debug, and extension-state support; and integrate selected security, update, connectivity, DSP, and edge-AI components. Native CI should protect the configurations used as readiness evidence.

**Priority projects:** [Zephyr]({{ '/project-reports/zephyr-rtos.html' | relative_url }}), [FreeRTOS]({{ '/project-reports/freertos.html' | relative_url }}), [ThreadX]({{ '/project-reports/eclipse-threadx.html' | relative_url }}), [NuttX]({{ '/project-reports/nuttx.html' | relative_url }}), [RT-Thread]({{ '/project-reports/rt-thread.html' | relative_url }}), embedded C libraries, architecture test suites, and platform-specific RTOS integrations.

## Embedded Development and Product Lifecycle

An embedded product needs more than a booting image. Developers require reproducible builds, board support, simulation, flashing, debugging, provisioning, connectivity, signed updates, rollback, diagnostics, automated testing, and recovery throughout the product lifecycle.

The detailed roadmap identifies inactive or incomplete RISC-V CI in Buildroot, missing and under-reviewed OpenOCD functionality, and uneven assessment across update and device-management projects. The Developer Cloud's physical-device service is a key dependency because lifecycle validation requires remote power control, console capture, flashing, failure recovery, and repeatable access to representative boards.

The 2027 objective is to validate complete lifecycle paths for selected platform classes using reproducible Buildroot and Yocto images, reliable local and remote debugging, provisioning, connectivity, secure update, rollback, recovery, and physical-device CI. Projects that have not yet received a gap analysis should be assessed before funding or delivery commitments are assigned.

**Priority projects:** [Buildroot]({{ '/project-reports/buildroot.html' | relative_url }}), [Yocto Project]({{ '/project-reports/yocto-project.html' | relative_url }}), [OpenOCD]({{ '/project-reports/openocd.html' | relative_url }}), [MCUboot]({{ '/project-reports/mcuboot.html' | relative_url }}), [OpenThread]({{ '/project-reports/openthread.html' | relative_url }}), [SWUpdate]({{ '/project-reports/swupdate.html' | relative_url }}), [RAUC]({{ '/project-reports/rauc.html' | relative_url }}), [Mender]({{ '/project-reports/mender.html' | relative_url }}), [Eclipse hawkBit]({{ '/project-reports/eclipse-hawkbit.html' | relative_url }}), [Uptane]({{ '/project-reports/uptane.html' | relative_url }}), [WAMR]({{ '/project-reports/wamr.html' | relative_url }}), [micro-ROS]({{ '/project-reports/micro-ros.html' | relative_url }}), [open62541]({{ '/project-reports/open62541-(opc-ua).html' | relative_url }}), embedded Linux configurations, and device-management tools.

## Embedded Security and Updates

Embedded security requirements depend on each platform class's privilege model, memory protection, storage, connectivity, and lifecycle. A complete path can include PMP or MPU isolation, secure boot, device identity, trusted execution where applicable, signed update, rollback protection, recovery, and tests that continue to run after deployment mechanisms change.

The detailed roadmap identifies missing FreeRTOS memory isolation, unresolved seL4 fault routing, the absence of a broadly adopted standards-compliant trusted-execution environment for 32-bit RISC-V microcontrollers, and a need for focused MCUboot `riscv32` enablement. Several secure-update, security-kernel, and trusted-execution projects have not yet received enough assessment to support implementation commitments.

The 2027 objective is to define security expectations for selected baselines, improve RTOS memory protection, establish secure and recoverable boot and update paths, assess trusted-execution options, and run lifecycle security tests through physical-device CI. Work should distinguish assessed gaps from areas where scoping is still required.

**Priority projects:** [MCUboot]({{ '/project-reports/mcuboot.html' | relative_url }}), [Zephyr]({{ '/project-reports/zephyr-rtos.html' | relative_url }}) and [FreeRTOS]({{ '/project-reports/freertos.html' | relative_url }}) protection, PMP/MPU support, device identity and provisioning, [Uptane]({{ '/project-reports/uptane.html' | relative_url }}), [SWUpdate]({{ '/project-reports/swupdate.html' | relative_url }}), [RAUC]({{ '/project-reports/rauc.html' | relative_url }}), [Mender]({{ '/project-reports/mender.html' | relative_url }}), [seL4]({{ '/project-reports/sel4.html' | relative_url }}), [Genode]({{ '/project-reports/genode.html' | relative_url }}), [OpenSK]({{ '/project-reports/opensk.html' | relative_url }}), embedded TEE implementations, and update-security components.

## AOSP and Multimedia

AOSP provides an application, security, packaging, and update platform for capable embedded and IoT devices. Its multimedia stack exercises camera, audio, video, vision, display, graphics, and gateway use cases that are representative of real products rather than isolated codec tests.

The detailed roadmap identifies a correctness-critical Bionic LTO ABI issue, no Bionic build CI, no fast JIT tier or RVV code generation in ART, and no RISC-V crypto acceleration in BoringSSL. Multimedia support is uneven: important decode and SIMD paths are absent in several codecs, some reviewed FFmpeg work has remained unmerged for extended periods, and native hardware CI is generally missing.

The 2027 objective is to continuously validate AOSP images on representative hardware, resolve critical Bionic and ART gaps, test build, update, rollback, and recovery, and qualify selected audio, image, video, and graphics pipelines. ART JIT work and BoringSSL acceleration have broad impact, while the existing codec backlog needs focused upstream review and native testing.

**Priority projects:** [AOSP]({{ '/project-reports/aosp.html' | relative_url }}), [Bionic]({{ '/project-reports/bionic.html' | relative_url }}), [ART]({{ '/project-reports/art.html' | relative_url }}), [BoringSSL]({{ '/project-reports/boringssl.html' | relative_url }}), [V8]({{ '/project-reports/v8.html' | relative_url }}), [FFmpeg]({{ '/project-reports/ffmpeg.html' | relative_url }}), [GStreamer]({{ '/project-reports/gstreamer.html' | relative_url }}), [dav1d]({{ '/project-reports/dav1d.html' | relative_url }}), [x264]({{ '/project-reports/libx264.html' | relative_url }}), [x265]({{ '/project-reports/libx265.html' | relative_url }}), [libaom]({{ '/project-reports/libaom.html' | relative_url }}), [libwebp]({{ '/project-reports/libwebp.html' | relative_url }}), [libpng]({{ '/project-reports/libpng.html' | relative_url }}), [libjpeg-turbo]({{ '/project-reports/libjpeg-turbo.html' | relative_url }}), Android codecs, [FLAC]({{ '/project-reports/flac.html' | relative_url }}), and [Skia]({{ '/project-reports/skia.html' | relative_url }}).

## DSP at the Edge

DSP supports audio, sensing, control, communications, multimedia, and edge-AI processing. The detailed roadmap identifies CMSIS-DSP compatibility as the required API direction for MCU software, while RISC-V vector and packed-SIMD kernels are needed beneath that interface. A shared API and conformance approach can reduce application-specific and vendor-specific fragmentation.

The 2027 objective is to confirm the API compatibility strategy, establish scalar correctness and benchmark suites, implement priority RVV and packed-SIMD backends, and validate them in selected RTOS, multimedia, edge-AI, and device configurations. Optimization claims should be backed by reproducible measurements and should not precede correctness coverage.

**Priority projects:** CMSIS-DSP-compatible APIs, RISC-V vector and packed-SIMD kernel libraries, RTOS integrations, multimedia DSP dependencies, and correctness and benchmark suites.
