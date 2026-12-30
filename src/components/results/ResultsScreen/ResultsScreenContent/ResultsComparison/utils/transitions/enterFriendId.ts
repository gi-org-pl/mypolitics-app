import { ComparisonMode } from "@/types/comparison";
import { readResultId } from "@/utils/results/readResultId";

import {
  type ComparisonState,
  ComparisonStatus,
  FriendRefusal,
} from "../../ResultsComparison.types";
import { isChoiceOpen } from "./isChoiceOpen";

// The field of the friend changed. The text is kept as typed. When it holds
// a result identifier - trimmed, in any letter case - that result is asked
// for, unless it is the one of the page, which is refused without a request:
// as the taker's own, or as one already compared when it is not the viewer's.
// A text that holds none asks for nothing.
export const enterFriendId = (
  state: ComparisonState,
  text: string,
  pageId: string,
  isOwn = true,
): ComparisonState => {
  if (!isChoiceOpen(state)) return state;

  const choice = { mode: ComparisonMode.Friend, friendId: text };
  const requestedId = readResultId(text);

  if (requestedId === undefined) {
    return { status: ComparisonStatus.Choosing, ...choice };
  }

  return requestedId === readResultId(pageId)
    ? {
        status: ComparisonStatus.Refused,
        ...choice,
        refusal: isOwn ? FriendRefusal.Own : FriendRefusal.Added,
      }
    : { status: ComparisonStatus.Fetching, ...choice, requestedId };
};
