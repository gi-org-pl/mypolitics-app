import type { StoredComparison } from "@/types/comparison";
import { createLinkedComparison } from "@/utils/comparison/link/createLinkedComparison";

import type { ComparisonContext } from "../../ResultsComparison.types";

// The comparison with the person of the page in it when the result is not
// the viewer's: first and told apart by letters, as in a comparison opened
// from a link by someone who is not in it. Unchanged when they are in it
// already, or when the result is the viewer's.
export const withPagePerson = (
  stored: StoredComparison,
  { result, pagePerson }: ComparisonContext,
): StoredComparison => {
  const resultId = result.id.toLowerCase();

  return !pagePerson ||
    stored.people.some((person) => person.resultId === resultId)
    ? stored
    : createLinkedComparison([{ resultId }, ...stored.people]);
};
