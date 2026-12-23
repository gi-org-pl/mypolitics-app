import { removeComparedPerson } from "@/utils/comparison/people/removeComparedPerson";
import { readResultId } from "@/utils/results/readResultId";

import {
  type ComparisonContext,
  type ComparisonState,
  ComparisonStatus,
  type FriendNamer,
} from "../../ResultsComparison.types";
import { toFriendsState } from "./toFriendsState";

// A friend leaves the comparison. The others keep their names and tints, and
// the view shown with its filter, the note of the missing and an open entry
// stay. An entry that refused the friend who leaves is emptied: the refusal
// is no longer true, and nothing would ask for the identifier kept without
// it. The last friend is not removed this way: ending the comparison does
// that.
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

  const { entry } = state;
  const isRefusedInEntry = entry && readResultId(entry.friendId) === id;

  return {
    ...toFriendsState(
      results,
      removeComparedPerson(state.stored, id),
      context,
      nameFriend,
    ),
    view: state.view,
    questionFilter: state.questionFilter,
    missing: state.missing,
    entry: isRefusedInEntry ? { friendId: "" } : entry,
  };
};
