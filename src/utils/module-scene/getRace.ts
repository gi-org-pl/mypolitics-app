import { MAX_RACERS, MIN_RACERS } from "@/constants/module-scene";
import type { Race } from "@/types/module-scene";
import type { ResolvedModule, ResultEntry } from "@/types/results";
import { isNumber } from "@/utils/number/isNumber";
import { sortRankedEntries } from "@/utils/result-modules/orientations/sortRankedEntries";
import { toSingleLine } from "@/utils/text/toSingleLine";

const toRacers = (entries: readonly ResultEntry[]): ResultEntry[] =>
  sortRankedEntries(entries)
    .filter(({ value }) => isNumber(value))
    .slice(0, MAX_RACERS);

// The first results of a ranking, or of its first category in which there is
// someone to race with; null when there is no such. A result without a value
// is left out: the parties linked to an identity are only named, not counted.
export const getRace = (
  module: Extract<ResolvedModule, { type: "horizontal_bar" }>,
): Race | null => {
  const races: Race[] =
    "categories" in module
      ? module.categories.map(({ name, entries }) => ({
          racers: toRacers(entries),
          category: toSingleLine(name) || undefined,
        }))
      : [{ racers: toRacers(module.entries) }];

  return races.find(({ racers }) => racers.length >= MIN_RACERS) ?? null;
};
