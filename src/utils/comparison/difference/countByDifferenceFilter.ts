import { DifferenceFilter } from "@/types/comparison";

import { matchesDifferenceFilter } from "./matchesDifferenceFilter";

// How many questions each filter of the list lists, for the counts shown on
// the filter: the distances of the questions, one per question.
export const countByDifferenceFilter = (
  distances: readonly (number | undefined)[],
): Record<DifferenceFilter, number> => {
  const count = (filter: DifferenceFilter) =>
    distances.filter((distance) => matchesDifferenceFilter(distance, filter))
      .length;

  return {
    [DifferenceFilter.Difference]: count(DifferenceFilter.Difference),
    [DifferenceFilter.Agreement]: count(DifferenceFilter.Agreement),
    [DifferenceFilter.All]: count(DifferenceFilter.All),
  };
};
