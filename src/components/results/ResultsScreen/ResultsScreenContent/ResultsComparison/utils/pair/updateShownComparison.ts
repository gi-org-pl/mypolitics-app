import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";

// A change of what a comparison shows - its view, its filter - applied to
// the comparison on the screen: the pair, while one of a group is open, and
// the comparison itself otherwise. A change the pair does not take leaves
// everything as it is.
export const updateShownComparison = (
  state: ComparisonState,
  update: (shown: ComparisonState) => ComparisonState,
): ComparisonState => {
  if (state.status !== ComparisonStatus.Comparing || !state.pair) {
    return update(state);
  }

  const comparison = update(state.pair.comparison);

  return comparison.status === ComparisonStatus.Comparing &&
    comparison !== state.pair.comparison
    ? { ...state, pair: { ...state.pair, comparison } }
    : state;
};
