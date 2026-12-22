import {
  SHORT_RESULTS_MATCH_TYPES,
  SHORT_RESULTS_MATCHES_MAX,
} from "@/constants/short-results";
import type { ResolvedModule, ResultEntry } from "@/types/results";
import { isNumber } from "@/utils/number/isNumber";
import { sortRankedEntries } from "@/utils/result-modules/orientations/sortRankedEntries";

// The closest entries of the quiz's ranking, the highest first. Of several
// rankings the one of parties or people is taken, else the first. A ranking
// by category has no single order. An entry without a value is no match,
// except in a ranking with no value at all, as the parties of the identity
// quiz are: there the matches are the ones linked to the leader, in its order.
export const getShortResultsMatches = (
  modules: readonly ResolvedModule[],
  leader?: ResultEntry,
): ResultEntry[] => {
  const linkedIds = leader?.orientation.linkedOrientationIds ?? [];
  const rankings = modules
    .flatMap((module) =>
      module.type === "horizontal_bar" && "entries" in module
        ? [sortRankedEntries(module.entries)]
        : [],
    )
    .map((entries) =>
      entries.some(({ value }) => isNumber(value))
        ? entries.filter(({ value }) => isNumber(value))
        : entries.filter(({ orientation }) =>
            linkedIds.includes(orientation.id),
          ),
    )
    .filter((entries) => entries.length > 0);

  const ranking =
    rankings.find(([{ orientation }]) =>
      SHORT_RESULTS_MATCH_TYPES.some((type) => type === orientation.type),
    ) ?? rankings[0];

  return (ranking ?? [])
    .slice(0, SHORT_RESULTS_MATCHES_MAX)
    .map(({ orientation, value }) => ({ orientation, value }));
};
