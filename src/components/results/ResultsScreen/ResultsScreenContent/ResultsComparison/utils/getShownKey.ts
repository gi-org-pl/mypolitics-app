import {
  type ComparisonState,
  ComparisonStatus,
} from "../ResultsComparison.types";

// What the tab shows, as a key that changes whenever its content is
// replaced: the mode selector, a running comparison, or a pair of it. A
// comparison asked for from outside the tab (`requestCount`, a new number per
// request) replaces the one that ran. The focus follows a change of the key.
export const getShownKey = (
  state: ComparisonState,
  requestCount = 0,
): string => {
  if (state.status !== ComparisonStatus.Comparing) return "choice";

  return state.pair
    ? `pair-${state.pair.first}-${state.pair.second}`
    : `comparison-${requestCount}`;
};
