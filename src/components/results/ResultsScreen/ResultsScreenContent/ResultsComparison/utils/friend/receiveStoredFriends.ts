import type { ResultLoadResult, SurveyResult } from "@/types/survey";
import { getFriendLetter } from "@/utils/comparison/people/getFriendLetter";

import { INITIAL_COMPARISON_STATE } from "../../ResultsComparison.constants";
import {
  type ComparisonContext,
  type ComparisonState,
  ComparisonStatus,
  type FriendNamer,
} from "../../ResultsComparison.types";
import { readFriendResult } from "./readFriendResult";
import { toFriendsState } from "./toFriendsState";
import { toStoredFriends } from "./toStoredFriends";
import { withPagePerson } from "./withPagePerson";

// The results of the friends kept in this browser were read, one load per
// friend in the order they are kept (`toStoredFriends`). The comparison runs
// again with those that can still be used, under their names and tints; a
// friend whose result cannot be read any more is left out, and named among
// the missing. The result of the page, kept by a comparison opened from a
// link, stays, and one that is not the viewer's joins a comparison kept
// without it. With no friend left, the mode selector.
export const receiveStoredFriends = (
  state: ComparisonState,
  loads: readonly ResultLoadResult[],
  context: ComparisonContext,
  nameFriend: FriendNamer,
): ComparisonState => {
  if (state.status !== ComparisonStatus.Restoring) return state;

  const stored = withPagePerson(state.stored, context);
  const results = loads
    .map((load) => readFriendResult(load, context.survey.id).result)
    .filter((result): result is SurveyResult => result !== undefined);
  const ids = new Set(results.map(({ id }) => id.toLowerCase()));
  const lost = toStoredFriends(stored, context.result.id).filter(
    ({ resultId }) => !ids.has(resultId),
  );
  const missing =
    lost.length > 0
      ? lost.map(
          (person) =>
            person.name ?? nameFriend(getFriendLetter(stored, person)),
        )
      : undefined;
  const people = stored.people.filter((person) => !lost.includes(person));

  if (results.length === 0) {
    return missing
      ? { ...INITIAL_COMPARISON_STATE, missing }
      : INITIAL_COMPARISON_STATE;
  }

  return {
    ...toFriendsState(results, { ...stored, people }, context, nameFriend),
    ...(missing && { missing }),
  };
};
