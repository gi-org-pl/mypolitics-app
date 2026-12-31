#!/usr/bin/env bash
set -euo pipefail

file="$(mktemp)"
trap 'rm -f "$file"' EXIT
status="$(curl -sS --proto '=https' --max-filesize 1M --retry 3 --max-time 30 -o "$file" -w '%{http_code}' "$1")"

case "$status" in
  200) cat "$file" ;;
  404) ;; # not published yet
  *) echo "$1 answered $status" >&2; exit 1 ;;
esac
