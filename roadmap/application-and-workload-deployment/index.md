---
title: Application and Workload Deployment
parent: Roadmap
nav_order: 6
---

# Application and Workload Deployment

Use representative applications, databases, analytics systems, and benchmarks to validate complete deployment paths. A workload is ready when it can be obtained, deployed, operated, observed, and maintained through a documented and reproducible channel, with material limitations made explicit.

## Application and Web Services

Application and web services validate networking, TLS, language runtimes, packaging, containers, observability, databases, caches, and foundational libraries as one deployable system. The category includes reverse proxies, web servers, and representative Java, Python, JavaScript, PHP, and Lua application frameworks.

The detailed roadmap does not yet contain gap assessments for nginx, Apache HTTP Server, HAProxy, Squid, Spring, Django, or Symfony. Establishing that baseline is the immediate task and should precede broad implementation commitments. Known gaps include V8 and Node.js correctness problems, simulator-only CI that has missed failures on physical hardware, no official Node.js RISC-V release binaries, and an unmerged LuaJIT port.

The 2027 objective is to select and continuously test at least one reference service stack, establish maintained installation paths, and validate TLS, networking, database, cache, container, orchestration, and telemetry integration with reproducible deployment instructions. Investment beyond that reference path should follow the missing gap assessments rather than assume that every listed framework needs architecture-specific work.

**Priority projects:** [nginx]({{ '/project-reports/nginx.html' | relative_url }}), [Apache HTTP Server]({{ '/project-reports/apache-httpd.html' | relative_url }}), [HAProxy]({{ '/project-reports/haproxy.html' | relative_url }}), [Squid]({{ '/project-reports/squid.html' | relative_url }}), representative [Node.js]({{ '/project-reports/node-js.html' | relative_url }}) applications, Java applications (e.g. [Spring Framework]({{ '/project-reports/spring-framework.html' | relative_url }})), [Python]({{ '/project-reports/python.html' | relative_url }}) applications (e.g. [Django]({{ '/project-reports/django.html' | relative_url }})), and PHP applications (e.g. [Symfony]({{ '/project-reports/symfony.html' | relative_url }})), [Lua]({{ '/project-reports/lua.html' | relative_url }}) and [LuaJIT]({{ '/project-reports/luajit.html' | relative_url }}) where used, and their deployment artifacts.

## Databases and Caching

Databases exercise storage, atomics, allocation, compression, checksums, recovery, backup, and operational tooling. Coverage must include relational systems, latency-sensitive caches, and document stores because gaps in any of these areas can prevent deployment of otherwise functional application stacks.

The detailed roadmap reports that PostgreSQL is functionally complete, with remaining Zbc CRC32C and Zbb popcount optimizations awaiting review and production evidence. MySQL relies on an old downstream patch that was not submitted upstream, MariaDB's MyRocks path depends on an unmerged RocksDB fix, and completed Redis and Valkey optimizations need hardware-backed maintainer validation. Memcached largely builds and runs, while MongoDB has not received an equivalent port assessment and may require a larger effort.

The 2027 objective is to provide RISC-V CI and maintained installation paths for representative relational, caching, and document-store workloads, then integrate selected systems into reference stacks with backup, restore, monitoring, failure testing, and reproducible performance evidence. Existing PostgreSQL, Redis, and Valkey work should be advanced through review and CI, while MySQL and MariaDB need sustainable upstream contribution paths.

**Priority projects:** [PostgreSQL]({{ '/project-reports/postgresql.html' | relative_url }}), [MySQL]({{ '/project-reports/mysql.html' | relative_url }}), [MariaDB]({{ '/project-reports/mariadb.html' | relative_url }}), [Redis]({{ '/project-reports/redis.html' | relative_url }}), [Valkey]({{ '/project-reports/valkey.html' | relative_url }}), [Memcached]({{ '/project-reports/memcached.html' | relative_url }}), [MongoDB]({{ '/project-reports/mongodb.html' | relative_url }}), relevant storage engines, packages, and container images.

## Data Analytics

Data analytics exercises Java and Python runtimes, JNI, RPC, storage formats, compression, vectorized execution, packaging, and cluster deployment. It includes both distributed JVM-based systems and in-process engines such as DuckDB and Polars, which serve different deployment models and require separate readiness evidence.

The detailed roadmap identifies shared native-library blockers across Spark, Flink, and Hadoop, including Arrow JNI and PySpark wheels, RocksDB/ForSt JNI, ORC native support, and the absence of a RISC-V fast path for Hadoop erasure coding. DuckDB has no official RISC-V binary or PyPI wheel and contains a platform-detection problem, while Polars is closer to packaging support through an existing community change. No reproducible RISC-V benchmark baseline exists for the major distributed engines.

The 2027 objective is to resolve shared native dependencies, make selected engines installable, and qualify one distributed pipeline and one in-process Python workflow with storage, observability, correctness, and performance baselines. The broader local-analytics group, including DataFusion and Vaex, requires assessment before it is added to implementation commitments.

**Priority projects:** [Apache Hadoop]({{ '/project-reports/apache-hadoop.html' | relative_url }}), [Spark]({{ '/project-reports/apache-spark.html' | relative_url }}), [Flink]({{ '/project-reports/apache-flink.html' | relative_url }}), [Avro]({{ '/project-reports/apache-avro.html' | relative_url }}), [Parquet]({{ '/project-reports/apache-parquet.html' | relative_url }}), [ORC]({{ '/project-reports/apache-orc.html' | relative_url }}), [Arrow]({{ '/project-reports/apache-arrow.html' | relative_url }}) dependencies, [OpenJDK]({{ '/project-reports/openjdk.html' | relative_url }}), [Netty]({{ '/project-reports/netty.html' | relative_url }}), [RocksDB]({{ '/project-reports/rocksdb.html' | relative_url }})/ForSt, [DuckDB]({{ '/project-reports/duckdb.html' | relative_url }}), [Polars]({{ '/project-reports/polars.html' | relative_url }}), [XGBoost]({{ '/project-reports/xgboost.html' | relative_url }}), and selected additional local engines.

## Benchmarks

Benchmarks provide evidence for engineering and investment decisions, but the detailed roadmap states that this category does not yet have a comprehensive gap analysis and is not ready for an investment decision. The first step is to assess whether each candidate builds, runs correctly, has a maintained RISC-V delivery path, and measures behavior relevant to the selected server and embedded platforms.

After that assessment, the 2027 objective is to establish reproducible baselines for selected workloads and automate recurring measurements where practical. Results should compare software versions on the same platform so improvements and regressions can be tracked over time. They are not intended to rank hardware vendors or compare RISC-V with another architecture.

**Projects to assess:** [FleetBench]({{ '/project-reports/fleetbench.html' | relative_url }}), [Geekbench]({{ '/project-reports/geekbench.html' | relative_url }}), [Google Benchmark]({{ '/project-reports/benchmark.html' | relative_url }}), [Multichase]({{ '/project-reports/multichase.html' | relative_url }}), [Neper]({{ '/project-reports/neper.html' | relative_url }}), and [Packetdrill]({{ '/project-reports/packetdrill.html' | relative_url }}).
