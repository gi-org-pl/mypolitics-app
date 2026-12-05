import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";

// Back from a pair to the group it was opened from, as the group was left.
export const closePair = (state: ComparisonState): ComparisonState => {
  if (state.status !== ComparisonStatus.Comparing || !state.pair) return state;

  const { pair: _pair, ...group } = state;

  return group;
};
