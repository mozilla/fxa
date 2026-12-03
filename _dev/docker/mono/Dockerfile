# Multi stage docker build for fxa-mono repo. Note that stages should be cached due to docker layer caching being
# turned on in CI.

FROM node:26.13.1-bookworm-slim AS fxa-base
# Node 26 images ship no yarn; yarn 1 hands off to the repo's yarnPath, as the Node 24 image did.
RUN npm install -g yarn@1.22.22 \
    && set -x \
    && addgroup --gid 10001 app \
    && adduser --disabled-password \
    --gecos '' \
    --gid 10001 \
    --home /build \
    --uid 10001 \
    app

# Utilities for fxa build
FROM fxa-base AS fxa-build-utils
RUN apt-get update && apt-get install -y \
    git-core \
    python3-setuptools \
    python3-dev \
    python3-pip \
    python3-venv \
    build-essential \
    zip \
    jq \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Utilities for fxa services
FROM fxa-base AS fxa-utils
RUN apt-get update && apt-get install -y \
    netcat-traditional \
    openssl \
    jq \
    curl \
    iputils-ping \
    && rm -rf /var/lib/apt/lists/*

# Build mono repo
FROM fxa-build-utils AS fxa-build
COPY --chown=app:app . /fxa
USER app
WORKDIR /fxa
RUN rm -rf .venv \
    && python3 -m venv .venv \
    && .venv/bin/pip install 'glean_parser~=19.0'
RUN _dev/docker/mono/build.sh $(cat packages/version.json | jq -r '.version.version')

# Final image
FROM fxa-utils AS fxa-mono
COPY --from=fxa-build --chown=app:app /fxa /fxa
COPY --from=fxa-build --chown=app:app /fxa/packages/version.json /app/version.json
USER app
