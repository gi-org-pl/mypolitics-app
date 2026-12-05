import { DifferenceFilter } from "@/types/comparison";
import { isNumber } from "@/utils/number/isNumber";

// Whether a question with the given distance between the answers is listed
// under a filter: differences are the questions answered differently,
// agreement those answered the same, and all lists every question, also one
// with no distance.
export const matchesDifferenceFilter = (
  distance: number | undefined,
  filter: DifferenceFilter,
): boolean => {
  if (filter === DifferenceFilter.All) return true;
  if (!isNumber(distance)) return false;

  return filter === DifferenceFilter.Difference ? distance > 0 : distance === 0;
};
