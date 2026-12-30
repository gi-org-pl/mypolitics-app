import { ComparisonMode } from "@/types/comparison";
import type { ResultLoadResult } from "@/types/survey";
import { addComparedPerson } from "@/utils/comparison/people/addComparedPerson";
import { createStoredComparison } from "@/utils/comparison/people/createStoredComparison";
import { getFriendLimit } from "@/utils/comparison/people/getFriendLimit";

import {
  type ComparisonContext,
  type ComparisonState,
  ComparisonStatus,
  type FriendNamer,
} from "../../ResultsComparison.types";
import { readFriendResult } from "../friend/readFriendResult";
import { toFriendsState } from "../friend/toFriendsState";
import { withPagePerson } from "../friend/withPagePerson";

// The read of the result of a friend ended: the comparison starts when the
// result can be used - with that friend as the first one this browser keeps
// for the taker, after the person of the page when that is not the viewer -
// and it is refused when it cannot. A read that was not waited for - the
// state moved on, or waits for another identifier - changes nothing.
export const receiveFriendResult = (
  state: ComparisonState,
  requestedId: string,
  load: ResultLoadResult,
  context: ComparisonContext,
  nameFriend: FriendNamer,
): ComparisonState => {
  if (
    state.status !== ComparisonStatus.Fetching ||
    state.requestedId !== requestedId
  ) {
    return state;
  }

  const read = readFriendResult(load, context.survey.id);

  return read.result
    ? toFriendsState(
        [read.result],
        withPagePerson(
          addComparedPerson(
            createStoredComparison(ComparisonMode.Friend),
            read.result.id,
            getFriendLimit(true),
          ),
          context,
        ),
        context,
        nameFriend,
      )
    : {
        status: ComparisonStatus.Refused,
        mode: ComparisonMode.Friend,
        friendId: state.friendId,
        refusal: read.refusal,
      };
};
