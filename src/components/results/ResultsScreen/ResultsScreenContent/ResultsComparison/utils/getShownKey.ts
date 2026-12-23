import { ComparisonMode } from "@/types/comparison";

import {
  type ComparisonState,
  ComparisonStatus,
} from "../ResultsComparison.types";

// What the tab shows, as a key that changes whenever its content is
// replaced: the mode selector, a running comparison, or a pair of it. A
// comparison asked for from outside the tab (`requestCount`, a new number per
// request) replaces the one that ran, and so does one with another
// orientation. The focus follows a change of the key.
export const getShownKey = (
  state: ComparisonState,
  requestCount = 0,
): string => {
  if (state.status !== ComparisonStatus.Comparing) return "choice";

  if (state.pair) return `pair-${state.pair.first}-${state.pair.second}`;

  return state.other.mode === ComparisonMode.Orientation
    ? `comparison-${requestCount}-${state.other.orientation.id}`
    : `comparison-${requestCount}`;
};
