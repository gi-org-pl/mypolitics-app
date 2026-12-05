import { toDrawnPerson } from "@/utils/comparison/people/toDrawnPerson";
import { resolveResult } from "@/utils/result-modules/resolveResult";

import {
  type ComparisonContext,
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";
import { toComparingState } from "../transitions/toComparingState";

// A cell of the matrix of a group was chosen: the two people of that pair
// compared on their own, as one friend is with the taker. The first of the
// two stands in the place of the taker - their result is the one laid out,
// under the name and tint they have in the group - so a pair of two friends
// has nobody as "you". A pair with the taker is the taker and that friend.
// The group stays as it was under it. People are named by their place in the
// list of the group, the taker first, the first before the second.
export const openPair = (
  state: ComparisonState,
  first: number,
  second: number,
  context: ComparisonContext,
): ComparisonState => {
  if (
    state.status !== ComparisonStatus.Comparing ||
    state.friends.length < 2 ||
    state.pair ||
    first < 0 ||
    second <= first ||
    second > state.friends.length
  ) {
    return state;
  }

  const other = state.friends[second - 1];

  if (first === 0) {
    return {
      ...state,
      pair: {
        first,
        second,
        context,
        comparison: {
          ...toComparingState(other, context),
          ...(state.taker && { taker: state.taker }),
        },
      },
    };
  }

  const side = state.friends[first - 1];
  const pairContext: ComparisonContext = {
    survey: context.survey,
    result: { ...side.result, id: side.orientation.id, isCalculated: true },
    resolved: resolveResult(context.survey, side.result),
  };

  return {
    ...state,
    pair: {
      first,
      second,
      context: pairContext,
      comparison: {
        ...toComparingState(other, pairContext),
        taker: toDrawnPerson(side),
      },
    },
  };
};
