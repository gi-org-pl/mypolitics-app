import { useLingui } from "@lingui/react/macro";

import type { RankedResult } from "@/types/module-scene";
import type { ResultEntry } from "@/types/results";
import { sortRankedEntries } from "@/utils/result-modules/orientations/sortRankedEntries";
import { getRankedValue } from "@/utils/results/getRankedValue";
import { toSingleLine } from "@/utils/text/toSingleLine";

// The results of a ranking that have a value, in the order of its card, each
// with its place. The place goes by the percents a person can see: two
// results that show the same one share the place.
export const useRankedResults = (
  entries: readonly ResultEntry[],
): RankedResult[] => {
  const { t } = useLingui();
  const ranked = sortRankedEntries(entries).flatMap((entry) => {
    const value = getRankedValue(entry);

    return value === null
      ? []
      : [{ orientation: entry.orientation, value, shown: Math.round(value) }];
  });

  return ranked.map(({ orientation, value, shown }) => ({
    orientation,
    name: toSingleLine(orientation.name) || t`Wynik`,
    value,
    place: ranked.findIndex((other) => other.shown === shown) + 1,
    isTied: ranked.filter((other) => other.shown === shown).length > 1,
  }));
};
