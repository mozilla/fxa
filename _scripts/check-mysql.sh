#!/bin/bash -e

PORT=${1:-3306}
HOST=${2:-localhost}
RETRY=60
# The server greeting names its default auth plugin: caching_sha2_password on
# MySQL 8.4, mysql_native_password on older servers.
for i in $(eval echo "{1..$RETRY}"); do
  if echo PING | nc "$HOST" "$PORT" | grep -qE 'mysql|caching_sha2_password'; then
    exit 0
  else
    if [ "$i" -lt $RETRY ]; then
      sleep 1
    fi
  fi
done

exit 1
