import { renameComparedPerson } from "@/utils/comparison/people/renameComparedPerson";

import {
  type ComparisonContext,
  type ComparisonState,
  ComparisonStatus,
  type FriendNamer,
} from "../../ResultsComparison.types";
import { toFriendsState } from "./toFriendsState";

// A friend goes by the name the taker typed - in this browser only. An empty
// name gives the default one back. The tint, the order, the view shown with
// its filter, the note of the missing and an open entry stay.
export const renameFriend = (
  state: ComparisonState,
  resultId: string,
  name: string,
  context: ComparisonContext,
  nameFriend: FriendNamer,
): ComparisonState => {
  if (state.status !== ComparisonStatus.Comparing || !state.stored) {
    return state;
  }

  return {
    ...toFriendsState(
      state.friends.map(({ result }) => result),
      renameComparedPerson(state.stored, resultId.toLowerCase(), name),
      context,
      nameFriend,
    ),
    view: state.view,
    questionFilter: state.questionFilter,
    missing: state.missing,
    entry: state.entry,
  };
};
