import type { CategoryArrow, ResolvedCategoryArrow } from "@/types/results";

// The names of the categories whose arrow is of the given kind, in quiz
// order, as one list; empty when there are none.
export const getCategoryNames = (
  arrows: readonly ResolvedCategoryArrow[],
  kind: CategoryArrow["kind"],
): string =>
  arrows
    .filter((arrow) => arrow.kind === kind)
    .map(({ categoryName }) => categoryName)
    .join(", ");
