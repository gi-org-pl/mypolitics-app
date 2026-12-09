import { MAX_COMPARED_PEOPLE } from "@/constants/comparison";
import type { LinkedPerson } from "@/types/comparison";

import { toComparisonParams } from "./toComparisonParams";

// The link of a comparison someone joins with their own result: theirs
// first - the result the comparison is then read on, with no name, as it is
// "you" there - and the people of the comparison after it, with their names,
// as many as a comparison holds. Nothing when the identifiers cannot make a
// link.
export const toJoinedLink = (
  ownId: string,
  people: readonly LinkedPerson[],
): URLSearchParams | undefined => {
  const own = ownId.trim().toLowerCase();

  return toComparisonParams(
    [
      { resultId: own },
      ...people.filter(({ resultId }) => resultId.trim().toLowerCase() !== own),
    ].slice(0, MAX_COMPARED_PEOPLE),
  );
};
