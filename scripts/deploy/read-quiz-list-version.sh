#!/usr/bin/env bash
set -euo pipefail

API_URL="${1:-https://api.mypolitics.pl/api}"
# In the order the build asks for them: the API caches its reply by address.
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
