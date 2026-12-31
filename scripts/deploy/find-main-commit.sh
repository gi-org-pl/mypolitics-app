#!/usr/bin/env bash
set -euo pipefail

ref="${1:-HEAD}"

sha="$(
  git rev-parse --verify --quiet --end-of-options "origin/$ref^{commit}" ||
    git rev-parse --verify --quiet --end-of-options "$ref^{commit}"
)" || {
  echo "::error::$ref is not a commit of this repository" >&2
  exit 1
}

if ! git merge-base --is-ancestor "$sha" origin/main; then
  echo "::error::$sha is not on main, so it cannot be published" >&2
  exit 1
fi

echo "$sha"
