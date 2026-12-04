#!/usr/bin/env bash
set -euo pipefail

CTX_DIR="$(cd "$(dirname "$0")/../context" && pwd)"
STATUS_DIR="$CTX_DIR/status"
DECISIONS="$CTX_DIR/decisions.md"
ISSUES=0

for f in "$STATUS_DIR"/*.md; do
  [[ -e "$f" ]] || continue
  lines=$(wc -l < "$f")
  if [[ "$lines" -gt 20 ]]; then
    echo "OVER_LIMIT: $f ($lines lines > 20)"
    ISSUES=$((ISSUES + 1))
  fi
  if ! grep -q '^state:' "$f"; then
    echo "MISSING_STATE: $f"
    ISSUES=$((ISSUES + 1))
  fi
done

[[ -s "$DECISIONS" ]] || { echo "MISSING_OR_EMPTY: $DECISIONS"; ISSUES=$((ISSUES + 1)); }

if [[ "$ISSUES" -eq 0 ]]; then
  echo "OK: status files and decisions.md are consistent."
else
  exit 1
fi
