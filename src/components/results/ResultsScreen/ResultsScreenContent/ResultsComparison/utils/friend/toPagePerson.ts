import { ComparisonMode, type DrawnPerson } from "@/types/comparison";
import { addComparedPerson } from "@/utils/comparison/people/addComparedPerson";
import { createStoredComparison } from "@/utils/comparison/people/createStoredComparison";

import type { FriendNamer } from "../../ResultsComparison.types";
import { toLinkedTaker } from "./toLinkedTaker";

// Who the result of the page is when it is not the viewer's: a friend on
// their own, so by the default name with no letter.
export const toPagePerson = (
  resultId: string,
  nameFriend: FriendNamer,
): DrawnPerson | undefined =>
  toLinkedTaker(
    addComparedPerson(
      createStoredComparison(ComparisonMode.Friend),
      resultId,
      1,
    ),
    resultId,
    nameFriend,
  );
