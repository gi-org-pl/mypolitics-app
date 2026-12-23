#!/usr/bin/env bash
# Prints the version of the public quiz lists: a hash of what the API answers
# for the tags that put a quiz on a list of the app (QUIZ_SPECIAL_TAGS),
# without what changes with every solved quiz. Fails when the API cannot be
# read. The first argument is the address of the API; empty: production.
# The tags are in the order of the build's own request: the reply is cached by
# address, and both have to see the same one.
set -euo pipefail

API_URL="${1:-https://api.mypolitics.pl/api}"
TAGS=listing,hero,featured,edu-programme,edu-partner

curl -fsS --retry 3 --max-time 30 "$API_URL/v1/survey?tags=$TAGS&lang=pl" |
  jq -ceS '
    if type == "array" then . else error("not a list") end
    | map({
        id, title, description, imageUrl,
        slugs: (.slugs // [] | sort),
        tags: (.tags // [] | sort)
      })
    | sort_by(.id)' |
  sha256sum | cut -d ' ' -f 1
