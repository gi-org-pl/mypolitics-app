import { getFriendLimit } from "@/utils/comparison/people/getFriendLimit";

import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";

// The place for one more person was chosen: the entry of a friend opens
// under the summary, empty. Only a comparison with friends that has room for
// one more opens it, and an open entry stays as it is.
export const openFriendEntry = (state: ComparisonState): ComparisonState =>
  state.status === ComparisonStatus.Comparing &&
  state.friends.length > 0 &&
  state.friends.length < getFriendLimit(true) &&
  !state.entry
    ? { ...state, entry: { friendId: "" } }
    : state;
