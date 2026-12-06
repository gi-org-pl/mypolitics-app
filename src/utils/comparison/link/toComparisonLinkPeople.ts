import { FRIEND_NAME_MAX_LENGTH } from "@/constants/comparison";
import type { LinkedPerson } from "@/types/comparison";

import { toComparisonLinkIds } from "./toComparisonLinkIds";

// The people a comparison link may carry: the identifiers as
// toComparisonLinkIds gives them, each with the name it first came with -
// trimmed and cut to the length a name can have here, and absent when
// nothing is left. Nothing when the identifiers cannot make a link.
export const toComparisonLinkPeople = (
  people: readonly LinkedPerson[],
): LinkedPerson[] | undefined =>
  toComparisonLinkIds(people.map(({ resultId }) => resultId))?.map(
    (resultId) => {
      const name = people
        .find((person) => person.resultId.trim().toLowerCase() === resultId)
        ?.name?.trim()
        .slice(0, FRIEND_NAME_MAX_LENGTH)
        .trim();

      return name ? { resultId, name } : { resultId };
    },
  );
