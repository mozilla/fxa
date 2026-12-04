#!/bin/bash -ex

docker run --rm \
    --name cloud-tasks-emulator \
    --add-host=host.docker.internal:host-gateway \
    -p 8123:8123 \
    ghcr.io/aertje/cloud-tasks-emulator:latest -host "0.0.0.0" -port "8123" -initial-queue "projects/test/locations/test/queues/delete-accounts-queue" -initial-queue "projects/test/locations/test/queues/inactive-first-email" -initial-queue "projects/test/locations/test/queues/inactive-second-email" -initial-queue "projects/test/locations/test/queues/inactive-third-email" -initial-queue "projects/test/locations/test/queues/metering-threshold-checks"
