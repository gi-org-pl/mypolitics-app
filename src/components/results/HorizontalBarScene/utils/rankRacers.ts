import type { ResultEntry } from "@/types/results";
import { sortRankedEntries } from "@/utils/result-modules/orientations/sortRankedEntries";

// The racers with new percents, given in the order they started, the
// highest first.
export const rankRacers = (
  racers: readonly ResultEntry[],
  values: readonly number[],
): ResultEntry[] =>
  sortRankedEntries(
    racers.map(({ orientation }, place) => ({
      orientation,
      value: values[place],
    })),
  );
