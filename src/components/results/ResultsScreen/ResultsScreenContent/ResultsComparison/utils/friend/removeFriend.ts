import { removeComparedPerson } from "@/utils/comparison/people/removeComparedPerson";

import {
  type ComparisonContext,
  type ComparisonState,
  ComparisonStatus,
  type FriendNamer,
} from "../../ResultsComparison.types";
import { toFriendsState } from "./toFriendsState";

// A friend leaves the comparison. The others keep their names and tints, and
// the view shown and an open entry stay. The last friend is not removed this
// way: ending the comparison does that.
export const removeFriend = (
  state: ComparisonState,
  resultId: string,
  context: ComparisonContext,
  nameFriend: FriendNamer,
): ComparisonState => {
  if (
    state.status !== ComparisonStatus.Comparing ||
    !state.stored ||
    state.friends.length < 2
  ) {
    return state;
  }

  const id = resultId.toLowerCase();
  const results = state.friends
    .map(({ result }) => result)
    .filter((result) => result.id.toLowerCase() !== id);

  if (results.length === state.friends.length) return state;

  return {
    ...toFriendsState(
      results,
      removeComparedPerson(state.stored, id),
      context,
      nameFriend,
    ),
    view: state.view,
    entry: state.entry,
  };
};
