import type { ResultLoadResult, SurveyResult } from "@/types/survey";

import { INITIAL_COMPARISON_STATE } from "../../ResultsComparison.constants";
import {
  type ComparisonContext,
  type ComparisonState,
  ComparisonStatus,
  type FriendNamer,
} from "../../ResultsComparison.types";
import { readFriendResult } from "../choice/readFriendResult";
import { toFriendsState } from "./toFriendsState";

// The results of the friends kept in this browser were read, one load per
// person in the order they are kept. The comparison runs again with those
// that can still be used, under their names and tints; a friend whose result
// cannot be read any more is left out. With none left, the mode selector.
export const receiveStoredFriends = (
  state: ComparisonState,
  loads: readonly ResultLoadResult[],
  context: ComparisonContext,
  nameFriend: FriendNamer,
): ComparisonState => {
  if (state.status !== ComparisonStatus.Restoring) return state;

  const results = loads
    .map((load) => readFriendResult(load, context.survey.id).result)
    .filter((result): result is SurveyResult => result !== undefined);
  const ids = new Set(results.map(({ id }) => id.toLowerCase()));
  const people = state.stored.people.filter(({ resultId }) =>
    ids.has(resultId),
  );

  if (people.length === 0) return INITIAL_COMPARISON_STATE;

  return toFriendsState(
    results,
    { ...state.stored, people },
    context,
    nameFriend,
  );
};
