#!/usr/bin/env bash
# Regenerate npm-packages.txt: the smallest set of npm packages, ranked by
# monthly downloads, that together account for 99% of all npm downloads.
#
# Downloads come from the `download-counts` package (nice-registry/download-counts),
# which publishes the monthly download count of every package on npm.
#
# Usage: ./update-npm-packages.sh [download-counts version]
set -euo pipefail

VERSION="${1:-2.20260901.0}"
SHARE="0.99"
cd "$(dirname "$0")"

curl -fsSL "https://registry.npmjs.org/download-counts/-/download-counts-${VERSION}.tgz" \
  | tar xzO package/counts.json \
  | python3 -c '
import json, sys
share = float(sys.argv[1])
counts = json.load(sys.stdin)
ranked = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))
total = sum(counts.values())
acc = 0
for name, n in ranked:
    print(name)
    acc += n
    if acc >= share * total:
        break
' "$SHARE" \
  | LC_ALL=C sort > npm-packages.txt

wc -l npm-packages.txt
