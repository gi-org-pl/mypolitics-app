import type { LinkedPerson, StoredComparison } from "@/types/comparison";
import { addComparedPerson } from "@/utils/comparison/people/addComparedPerson";
import { renameComparedPerson } from "@/utils/comparison/people/renameComparedPerson";

// A comparison kept in this browser with the people of a link added, in the
// order of the link, after those it has, under the names the link gives
// them. Whoever is in it already keeps their slot and name, and nobody is
// added beyond `limit`.
export const mergeComparisonLink = (
  comparison: StoredComparison,
  people: readonly LinkedPerson[],
  limit: number,
): StoredComparison =>
  people.reduce((merged, { resultId, name }) => {
    const added = addComparedPerson(merged, resultId, limit);

    return added !== merged && name
      ? renameComparedPerson(added, resultId.trim().toLowerCase(), name)
      : added;
  }, comparison);
