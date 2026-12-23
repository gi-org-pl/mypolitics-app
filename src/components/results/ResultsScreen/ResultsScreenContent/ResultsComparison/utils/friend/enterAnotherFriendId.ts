import { readResultId } from "@/utils/results/readResultId";

import {
  type ComparisonState,
  ComparisonStatus,
  FriendRefusal,
} from "../../ResultsComparison.types";

// The field of the entry of one more friend changed. The text is kept as
// typed. A result identifier is asked for, unless it is the taker's own or
// one already in the comparison, which are refused without a request. In a
// comparison opened from a link by someone who is not in it, the result of
// the page is one of its people, not the viewer's own. A text that holds none
// asks for nothing.
export const enterAnotherFriendId = (
  state: ComparisonState,
  text: string,
  ownId: string,
): ComparisonState => {
  if (state.status !== ComparisonStatus.Comparing || !state.entry) {
    return state;
  }

  const requestedId = readResultId(text);

  if (requestedId === undefined) {
    return { ...state, entry: { friendId: text } };
  }

  if (requestedId === readResultId(ownId)) {
    return {
      ...state,
      entry: {
        friendId: text,
        refusal: state.taker ? FriendRefusal.Added : FriendRefusal.Own,
      },
    };
  }

  if (
    state.friends.some(({ result }) => readResultId(result.id) === requestedId)
  ) {
    return {
      ...state,
      entry: { friendId: text, refusal: FriendRefusal.Added },
    };
  }

  return { ...state, entry: { friendId: text, requestedId } };
};
