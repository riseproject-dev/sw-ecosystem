# Stage 1: grab the oxigraph binary from the official image
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} ghcr.io/oxigraph/oxigraph:latest AS oxigraph

# Base: rust + oxigraph binary + pg-collect installed once. All collectors derive from this.
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} rust:1-bookworm AS pg-collect-base

COPY --from=oxigraph /usr/local/bin/oxigraph /usr/local/bin/oxigraph

ADD https://github.com/luhenry/packagegraph-platform.git#a3d415177db131f169250745b609995e08b89994:etl/pg-collect /pg-collect
RUN cargo install --path /pg-collect

# ---------------------------------------------------------------------------
# Phase 1: independent collectors -- built in parallel by BuildKit.
# Each is pinned to the native build arch and uses an isolated cache mount.
# ---------------------------------------------------------------------------

# Ubuntu resolute (main) / amd64
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} pg-collect-base AS collect-ubuntu-main
RUN --mount=type=cache,target=/tmp/cache,id=cache-ubuntu-main \
    pg-collect deb-full \
      --repo https://archive.ubuntu.com/ubuntu \
      --dist resolute --component main \
      --arch amd64 \
      --with-sources --with-salsa \
      --cache-dir /tmp/cache \
      -o /ubuntu-resolute.nt

# Ubuntu resolute (universe) / amd64
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} pg-collect-base AS collect-ubuntu-universe
RUN --mount=type=cache,target=/tmp/cache,id=cache-ubuntu-universe \
    pg-collect deb-full \
      --repo https://archive.ubuntu.com/ubuntu \
      --dist resolute --component universe \
      --arch amd64 \
      --with-sources --with-salsa \
      --cache-dir /tmp/cache \
      -o /ubuntu-universe-resolute.nt

# Ubuntu resolute (main, ports) / arm64, riscv64
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} pg-collect-base AS collect-ubuntu-ports-main
RUN --mount=type=cache,target=/tmp/cache,id=cache-ubuntu-ports-main \
    pg-collect deb-full \
      --repo https://ports.ubuntu.com/ubuntu-ports \
      --dist resolute --component main \
      --arch arm64 --arch riscv64 \
      --with-sources --with-salsa \
      --cache-dir /tmp/cache \
      -o /ubuntu-ports-resolute.nt

# Ubuntu resolute (universe, ports) / arm64, riscv64
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} pg-collect-base AS collect-ubuntu-ports-universe
RUN --mount=type=cache,target=/tmp/cache,id=cache-ubuntu-ports-universe \
    pg-collect deb-full \
      --repo https://ports.ubuntu.com/ubuntu-ports \
      --dist resolute --component universe \
      --arch arm64 --arch riscv64 \
      --with-sources --with-salsa \
      --cache-dir /tmp/cache \
      -o /ubuntu-ports-universe-resolute.nt

# PyPI
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} pg-collect-base AS collect-pypi
ARG CACHEBUST
RUN --mount=type=bind,source=pypi-packages.txt,target=/pypi-packages.txt \
    --mount=type=cache,target=/tmp/cache,id=cache-pypi \
    bash -eux -o pipefail <<'EOF'

  echo "run ${CACHEBUST}"

  pg-collect pypi \
    --packages-file /pypi-packages.txt \
    --max-depth 256 \
    --max-packages 100000 \
    --release-files all \
    --cache-dir /tmp/cache \
    --cache-ttl-hours 0 --no-serial-index \
    -o /pypi.nt
EOF

# npm
# Seeded with the packages making up 99% of npm downloads
# (update-npm-packages.sh), walking their dependencies. No HTTP cache: the
# package documents add up to ~18 GB, and a cold run (~1.5 min) is faster
# than revalidating that cache.
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} pg-collect-base AS collect-npm
ARG CACHEBUST
RUN --mount=type=bind,source=npm-packages.txt,target=/npm-packages.txt \
    bash -eux -o pipefail <<'EOF'

  echo "run ${CACHEBUST}"

  pg-collect npm \
    --packages-file /npm-packages.txt \
    --max-depth 256 \
    --max-packages 100000 \
    -o /npm.nt
EOF

# Maven
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} pg-collect-base AS collect-maven
ARG CACHEBUST
RUN --mount=type=bind,source=maven-packages.txt,target=/maven-packages.txt \
    --mount=type=cache,target=/tmp/cache,id=cache-maven \
    bash -eux -o pipefail <<'EOF'

  echo "run ${CACHEBUST}"

  pg-collect maven \
    --packages-file /maven-packages.txt \
    --max-depth 256 \
    --max-packages 100000 \
    --cache-dir /tmp/cache --cache-refresh \
    -o /maven.nt
EOF

# ---------------------------------------------------------------------------
# Phase 1 convergence: load all collected .nt files into the database.
# ---------------------------------------------------------------------------
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} pg-collect-base AS db-load-1
# Bind-mounted, not copied: the PyPI output alone is ~20 GB, and a copy
# would store it twice on the builder.
RUN --mount=type=bind,from=collect-ubuntu-main,source=/ubuntu-resolute.nt,target=/ubuntu-resolute.nt \
    --mount=type=bind,from=collect-ubuntu-universe,source=/ubuntu-universe-resolute.nt,target=/ubuntu-universe-resolute.nt \
    --mount=type=bind,from=collect-ubuntu-ports-main,source=/ubuntu-ports-resolute.nt,target=/ubuntu-ports-resolute.nt \
    --mount=type=bind,from=collect-ubuntu-ports-universe,source=/ubuntu-ports-universe-resolute.nt,target=/ubuntu-ports-universe-resolute.nt \
    --mount=type=bind,from=collect-pypi,source=/pypi.nt,target=/pypi.nt \
    --mount=type=bind,from=collect-npm,source=/npm.nt,target=/npm.nt \
    --mount=type=bind,from=collect-maven,source=/maven.nt,target=/maven.nt \
    oxigraph load \
      --location /project-graph \
      --file /ubuntu-resolute.nt \
      --file /ubuntu-universe-resolute.nt \
      --file /ubuntu-ports-resolute.nt \
      --file /ubuntu-ports-universe-resolute.nt \
      --file /pypi.nt \
      --file /npm.nt \
      --file /maven.nt \
      --lenient

# ---------------------------------------------------------------------------
# Phase 2: enrichers -- built in parallel, each queries its own oxigraph server
# against the DB from db-load-1.
# ---------------------------------------------------------------------------

# GitHub enrichment
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} db-load-1 AS enrich-github
ARG CACHEBUST
RUN --mount=type=cache,target=/tmp/cache,id=cache-github \
    --mount=type=secret,id=GITHUB_TOKEN \
    bash -eux -o pipefail <<'EOF'

  echo "run ${CACHEBUST}"

  # launch oxigraph server in the background
  oxigraph serve --location /project-graph &
  OXIGRAPH_PID=$!
  # wait for the server to be ready
  # until oxigraph info --location /project-graph; do sleep 1; done
  sleep 5

  # Enrich the database with GitHub data. Asked again every run: GraphQL
  # has no conditional requests; contributor lists are revalidated by ETag.
  # The cap keeps the run well inside the App token's hourly REST budget.
  pg-collect enrich-github \
    --endpoint http://localhost:7878/ \
    --github-token "$(cat /run/secrets/GITHUB_TOKEN)" \
    --cache-dir /tmp/cache \
    --cache-ttl-hours 0 --contributors-ttl-hours 0 \
    --graphql-batch 40 --max-contributor-requests 700 \
    -o /github.nt

  # kill the oxigraph server
  kill $OXIGRAPH_PID || true
EOF

# # Repology enrichment
# ARG BUILDARCH
# FROM --platform=linux/${BUILDARCH} db-load-1 AS enrich-repology
# RUN --mount=type=cache,target=/tmp/cache,id=cache-repology \
#     bash -eux -o pipefail <<'EOF'

#   # launch oxigraph server in the background
#   oxigraph serve --location /project-graph &
#   OXIGRAPH_PID=$!
#   # wait for the server to be ready
#   # until oxigraph info --location /project-graph; do sleep 1; done
#   sleep 5

#   # Enrich the database with Repology data
#   pg-collect enrich-repology \
#     --endpoint http://localhost:7878/ \
#     --cache-dir /tmp/cache \
#     -o /repology.nt

#   # kill the oxigraph server
#   kill $OXIGRAPH_PID || true
# EOF

# ---------------------------------------------------------------------------
# Phase 2 convergence: load enrichment data and optimize the final DB.
# Keeps the stage name `db-builder` so the final image's COPY is unchanged.
# ---------------------------------------------------------------------------
ARG BUILDARCH
FROM --platform=linux/${BUILDARCH} db-load-1 AS db-builder

COPY --from=enrich-github   /github.nt   /github.nt
# COPY --from=enrich-repology /repology.nt /repology.nt
RUN oxigraph load \
      --location /project-graph \
      --file /github.nt \
      --lenient

RUN oxigraph optimize --location /project-graph

# Stage 3: build Python venv
FROM python:3.12-slim AS py-builder

COPY requirements.txt .
RUN python -m venv /venv && \
    /venv/bin/pip install --upgrade pip && \
    /venv/bin/pip install --no-cache-dir -r requirements.txt

# Final image: Python MCP server with pyoxigraph reading the pre-built database
FROM python:3.12-slim

COPY --from=db-builder /project-graph /app/project-graph
COPY --from=py-builder /venv /venv
COPY server.py /app/server.py

ENV PROJECT_GRAPH_DB=/app/project-graph
CMD ["/venv/bin/python", "/app/server.py"]
