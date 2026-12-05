import type { StoredComparison } from "@/types/comparison";
import { addComparedPerson } from "@/utils/comparison/people/addComparedPerson";

// A comparison kept in this browser with the people of a link added, in the
// order of the link, after those it has. Whoever is in it already keeps their
// slot and name, and nobody is added beyond `limit`.
export const mergeComparisonLink = (
  comparison: StoredComparison,
  ids: readonly string[],
  limit: number,
): StoredComparison =>
  ids.reduce(
    (merged, resultId) => addComparedPerson(merged, resultId, limit),
    comparison,
  );
