import type { ResultLoadResult } from "@/types/survey";
import { addComparedPerson } from "@/utils/comparison/people/addComparedPerson";
import { getFriendLimit } from "@/utils/comparison/people/getFriendLimit";

import {
  type ComparisonContext,
  type ComparisonState,
  ComparisonStatus,
  type FriendNamer,
} from "../../ResultsComparison.types";
import { readFriendResult } from "../choice/readFriendResult";
import { toFriendsState } from "./toFriendsState";

// The read of the result asked for through the entry of one more friend
// ended. A result that can be used joins the comparison as the last friend,
// the entry closes and the view shown stays; one that cannot is refused in
// the entry. A read that was not waited for changes nothing. A comparison
// opened from a link keeps the result of the page with its people, so that
// result does not take a place of the friends.
export const receiveAnotherFriend = (
  state: ComparisonState,
  requestedId: string,
  load: ResultLoadResult,
  context: ComparisonContext,
  nameFriend: FriendNamer,
): ComparisonState => {
  if (
    state.status !== ComparisonStatus.Comparing ||
    !state.stored ||
    state.entry?.requestedId !== requestedId
  ) {
    return state;
  }

  const read = readFriendResult(load, context.survey.id);

  if (!read.result) {
    return {
      ...state,
      entry: { friendId: state.entry.friendId, refusal: read.refusal },
    };
  }

  return {
    ...toFriendsState(
      [...state.friends.map(({ result }) => result), read.result],
      addComparedPerson(
        state.stored,
        read.result.id,
        getFriendLimit(state.taker === undefined),
      ),
      context,
      nameFriend,
    ),
    view: state.view,
  };
};
