#!/usr/bin/env bash
set -euo pipefail

# Cargo may retain two semver-incompatible SmartCore versions after pinning
# arrowspace. Two-NN needs the exact same DenseMatrix type on both sides.
smartcore_version() {
    cargo tree -p "$1" --edges normal --depth 1 --prefix none --format '{p}' |
        awk '$1 == "smartcore" { sub(/^v/, "", $2); print $2; found = 1 } END { if (!found) exit 1 }'
}

required=$(smartcore_version arrowspace)
current=$(smartcore_version arrowspace-benches)
if [[ "$current" != "$required" ]]; then
    cargo update -p "smartcore@$current" --precise "$required"
fi
