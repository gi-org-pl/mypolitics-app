import type { ResultEntry } from "@/types/results";
import { getRankedValue } from "@/utils/results/getRankedValue";
import { isOrientationShown } from "@/utils/results/isOrientationShown";

const ABSENT_VALUE_RANK = -1;

// The rows of a ranking as it is drawn and read: the shown orientations, the
// highest value first, an entry without a value last, equal values in the
// order given. The chart draws them in this order, and an example's leader
// is the first of them.
export const sortRankedEntries = <Entry extends ResultEntry>(
  entries?: readonly Entry[],
): Entry[] => {
  if (!Array.isArray(entries)) return [];

  return entries
    .filter(
      (entry) =>
        typeof entry === "object" &&
        entry !== null &&
        isOrientationShown(entry.orientation),
    )
    .map((entry, index) => ({ entry, index, value: getRankedValue(entry) }))
    .sort(
      (first, second) =>
        (second.value ?? ABSENT_VALUE_RANK) -
          (first.value ?? ABSENT_VALUE_RANK) || first.index - second.index,
    )
    .map(({ entry }) => entry);
};
