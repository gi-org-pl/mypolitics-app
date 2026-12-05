import { readResultId } from "@/utils/results/readResultId";

import { FriendNotice } from "../../FriendForm/FriendForm.types";
import type { FriendEntry } from "../../ResultsComparison.types";

// What the field of the entry of one more friend says: why the result cannot
// be added, that it is on the way, that the text is no identifier, or the
// hint.
export const getEntryNotice = ({
  friendId,
  requestedId,
  refusal,
}: FriendEntry): FriendNotice => {
  if (refusal) return refusal;
  if (requestedId !== undefined) return FriendNotice.Fetching;

  return friendId.trim() !== "" && readResultId(friendId) === undefined
    ? FriendNotice.Invalid
    : FriendNotice.Hint;
};
