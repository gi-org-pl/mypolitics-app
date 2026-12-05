import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";

// The result identifiers of everyone of a running comparison with friends:
// the result of the page first, then every friend in the order they were
// added - what a link of it carries. None while no comparison with friends
// runs.
export const toComparisonIds = (
  state: ComparisonState,
  resultId: string,
): string[] =>
  state.status === ComparisonStatus.Comparing && state.friends.length > 0
    ? [resultId, ...state.friends.map(({ result }) => result.id)].map((id) =>
        id.toLowerCase(),
      )
    : [];
