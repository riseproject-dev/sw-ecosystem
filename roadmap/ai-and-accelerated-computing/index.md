---
title: AI and Accelerated Computing
parent: Roadmap
nav_order: 5
---

# AI and Accelerated Computing

Enable AI deployment from datacenter inference to edge and MCU systems through shared numerical libraries, frameworks, model-serving stacks, portable edge runtimes, and coordinated accelerator integration. The work must cover installation, correctness, CI, deployment, and observability before optimization can be treated as production-ready.

## AI Frameworks and Compute Libraries

AI frameworks depend on numerical, threading, JIT, feature-detection, packaging, and accelerator libraries beneath their user-facing APIs. PyTorch is the central dependency for both datacenter and edge work, while TensorFlow and ONNX share many of the same compute-library and packaging foundations.

The detailed roadmap identifies several concrete blockers. OpenBLAS has a DGEMM correctness problem that existing non-RVV CI does not catch. A cpuinfo change for RVV and Zvfh detection is needed by XNNPACK, ONNX, and LiteRT. FBGEMM cannot build because asmjit lacks RISC-V support, and PyTorch kernel work depends on an upstream decision about its `Vectorized<>` design. These shared dependencies should be addressed before duplicating fixes in individual frameworks.

The 2027 objective is to provide reliable PyTorch installation and native RISC-V CI through at least one maintained channel, fix shared numerical-library correctness issues, unblock JIT and feature-detection dependencies, and establish coordinated vector and accelerator paths. Maintained installation is a first milestone, not a substitute for upstream support or performance qualification.

**Priority projects:** [PyTorch]({{ '/project-reports/pytorch.html' | relative_url }}), [TensorFlow]({{ '/project-reports/tensorflow.html' | relative_url }}), [ONNX]({{ '/project-reports/onnx.html' | relative_url }}), [Triton]({{ '/project-reports/triton.html' | relative_url }}), [OpenBLAS]({{ '/project-reports/openblas.html' | relative_url }}), [oneDNN]({{ '/project-reports/onednn.html' | relative_url }}), [XNNPACK]({{ '/project-reports/xnnpack.html' | relative_url }}), [FBGEMM]({{ '/project-reports/fbgemm.html' | relative_url }}), [gloo]({{ '/project-reports/gloo.html' | relative_url }}), [numba]({{ '/project-reports/numba.html' | relative_url }}), [NNPACK]({{ '/project-reports/nnpack.html' | relative_url }}), [pthreadpool]({{ '/project-reports/pthreadpool.html' | relative_url }}), [cpuinfo]({{ '/project-reports/cpuinfo.html' | relative_url }}), [asmjit]({{ '/project-reports/asmjit.html' | relative_url }}), [xbyak-riscv]({{ '/project-reports/xbyak-riscv.html' | relative_url }}), [chipStar]({{ '/project-reports/chipstar.html' | relative_url }}), and related dependencies.

## Datacenter and Agentic AI

Datacenter and agentic AI combine model serving, distributed execution, retrieval, tokenization, serialization, packaging, communication, and accelerator access into one demanding workload. The category includes inference servers, distributed runtimes, vector search, model and tokenizer delivery, and the telemetry needed to operate them.

The detailed roadmap reports that vLLM already has RISC-V vector attention, quantization, and INT8 work, but normal installation depends on architecture-specific wheels for packages such as SentencePiece, tiktoken, and msgspec. SGLang is blocked by a numba JIT crash and incomplete CPU operation coverage. Ray inherits protobuf, gRPC, and BoringSSL gaps, while FAISS has a packaging defect that prevents normal installation. Several projects also depend on a very small number of RISC-V reviewers.

The 2027 objective is to remove installation and shared-dependency barriers from selected inference stacks, demonstrate reproducible model serving, and validate CPU and supported accelerator-host paths with standard deployment and telemetry. GPU work is limited to RISC-V host integration with established NVIDIA and AMD software stacks, not development of new graphics stacks.

**Priority projects:** [vLLM]({{ '/project-reports/vllm.html' | relative_url }}), [SGLang]({{ '/project-reports/sglang.html' | relative_url }}), [llama.cpp]({{ '/project-reports/llama-cpp.html' | relative_url }}), [whisper.cpp]({{ '/project-reports/whisper-cpp.html' | relative_url }}), [Ray]({{ '/project-reports/ray.html' | relative_url }}), [FAISS]({{ '/project-reports/faiss.html' | relative_url }}), [gemma.cpp]({{ '/project-reports/gemma-cpp.html' | relative_url }}), Hugging Face libraries ([Hub]({{ '/project-reports/huggingface-hub.html' | relative_url }}), [Transformers]({{ '/project-reports/huggingface-transformers.html' | relative_url }}), and [Optimum]({{ '/project-reports/huggingface-optimum.html' | relative_url }})), [text-generation-inference]({{ '/project-reports/text-generation-inference.html' | relative_url }}), [safetensors]({{ '/project-reports/safetensors.html' | relative_url }}), [tokenizers]({{ '/project-reports/tokenizers.html' | relative_url }}), [tiktoken]({{ '/project-reports/tiktoken.html' | relative_url }}), [SentencePiece]({{ '/project-reports/sentencepiece.html' | relative_url }}), [msgspec]({{ '/project-reports/msgspec.html' | relative_url }}), [CUDA]({{ '/project-reports/cuda.html' | relative_url }}), [ROCm]({{ '/project-reports/rocm.html' | relative_url }}), and [NCCL]({{ '/project-reports/nccl.html' | relative_url }}) host support.

## Edge and On-Device AI

On-device AI spans application-class Linux and AOSP systems, RTOS devices, and constrained microcontrollers. These targets have different memory, power, accelerator, update, and real-time constraints, so runtime choices and readiness criteria must be tied to selected platform classes rather than presented as one interchangeable stack.

The detailed roadmap shows uneven maturity. ExecuTorch has upstream Linux support and working RVV inference through XNNPACK for several models, but its bare-metal path lacks CI and its native RISC-V backend has not been implemented. LiteRT has no RISC-V port and inherits cpuinfo, XNNPACK, and abseil-cpp gaps. TFLite-Micro has no in-tree RISC-V target, and the available community fork is substantially behind upstream. The wider vendor-runtime group has not yet been assessed.

The 2027 objective is to select strategic runtimes by platform class, establish reproducible delivery and native CI, and validate model conversion, deployment, update, and optimized execution on representative Linux, AOSP, RTOS, and bare-metal targets. Unassessed runtimes need a scoping pass before engineering commitments are made.

**Priority projects:** [ExecuTorch]({{ '/project-reports/executorch.html' | relative_url }}), [LiteRT]({{ '/project-reports/litert.html' | relative_url }}), [TFLite-Micro]({{ '/project-reports/tensorflow-lite-micro-(tflm).html' | relative_url }}), [ncnn]({{ '/project-reports/ncnn.html' | relative_url }}), [MNN]({{ '/project-reports/mnn.html' | relative_url }}), [MindSpore Lite]({{ '/project-reports/mindspore-lite.html' | relative_url }}), [Paddle Lite]({{ '/project-reports/paddlepaddle-lite.html' | relative_url }}), [OpenVINO Runtime]({{ '/project-reports/openvino-runtime.html' | relative_url }}), [NNCF]({{ '/project-reports/nncf-(neural-network-compression-framework).html' | relative_url }}), [Intel Neural Compressor]({{ '/project-reports/intel-neural-compressor-(inc).html' | relative_url }}) where relevant, [Apache TVM/microTVM]({{ '/project-reports/apache-tvm-microtvm.html' | relative_url }}), and Edge Impulse integrations ([Zephyr module]({{ '/project-reports/edge-impulse-sdk-zephyr-module.html' | relative_url }}) and [Open CMSIS pack]({{ '/project-reports/edge-impulse-sdk-open-cmsis-pack.html' | relative_url }})).

## Accelerator and Matrix-Extension Enablement

Accelerated computing requires coordinated support across specifications, compilers, assemblers, ABIs, kernel state management, debuggers, profilers, libraries, frameworks, drivers, runtimes, containers, and orchestration. A change in one layer is not usable until architectural state can move correctly through context switches, signals, virtualization, debugging, checkpoint and restore, and application deployment.

The detailed roadmap states that AME, IME, and VME work is gated by specification maturity, with different schedules and levels of completeness. Toolchain parsing, intrinsics, psABI rules, kernel interfaces, debugger support, and framework integration must follow stable specifications. Host integration for established GPU software and chipStar's CUDA/HIP-on-CPU path can proceed separately where existing interfaces are available.

The 2027 objective is to maintain a cross-layer dependency map, implement support only where interfaces are stable, align toolchain, kernel, debugger, and userspace work, and validate selected accelerator paths through application-level tests. RISC-V International owns matrix-extension specifications; RISE should contribute implementation experience without substituting roadmap dates for specification decisions.
