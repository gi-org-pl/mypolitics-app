import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";

// The entry of one more friend closes, and what was typed in it is gone; a
// result asked for through it is no longer waited for.
export const closeFriendEntry = (state: ComparisonState): ComparisonState =>
  state.status === ComparisonStatus.Comparing && state.entry
    ? { ...state, entry: undefined }
    : state;
