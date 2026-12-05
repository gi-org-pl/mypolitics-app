import type { DrawnPerson } from "@/types/comparison";
import { toDrawnPerson } from "@/utils/comparison/people/toDrawnPerson";
import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";

// The others of a running comparison as the summary draws them: every
// friend in the order they were added, or the one orientation. None while
// no comparison runs.
export const toDrawnOthers = (state: ComparisonState): DrawnPerson[] => {
  if (state.status !== ComparisonStatus.Comparing) return [];

  return state.friends.length > 0
    ? state.friends.map(toDrawnPerson)
    : [toDrawnPerson(state.other)];
};
