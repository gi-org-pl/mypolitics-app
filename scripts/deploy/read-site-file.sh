#!/usr/bin/env bash
# Prints a text file published with the site, or nothing when the site answers
# 404. Any other answer is a failure. The argument is the address of the file.
set -euo pipefail

file="$(mktemp)"
trap 'rm -f "$file"' EXIT
status="$(curl -sS --retry 3 --max-time 30 -o "$file" -w '%{http_code}' "$1")"

case "$status" in
  200) cat "$file" ;;
  404) ;;
  *) echo "$1 answered $status" >&2; exit 1 ;;
esac
