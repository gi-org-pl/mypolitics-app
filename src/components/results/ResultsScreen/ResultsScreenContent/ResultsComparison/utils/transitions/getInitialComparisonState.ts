import { ComparisonMode, type StoredComparison } from "@/types/comparison";

import { INITIAL_COMPARISON_STATE } from "../../ResultsComparison.constants";
import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";

// What the tab starts in: the friends this browser keeps for the result of
// the taker are read again, or - with none kept - the mode selector, empty.
export const getInitialComparisonState = (
  stored: StoredComparison | undefined,
): ComparisonState =>
  stored && stored.mode === ComparisonMode.Friend && stored.people.length > 0
    ? {
        status: ComparisonStatus.Restoring,
        mode: ComparisonMode.Friend,
        friendId: "",
        stored,
      }
    : INITIAL_COMPARISON_STATE;
