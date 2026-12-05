import type { DifferenceFilter } from "@/types/comparison";

import {
  type ComparisonState,
  ComparisonStatus,
  ComparisonView,
} from "../../ResultsComparison.types";

// The questions view of a running comparison, with a filter: what the footer
// of a card of where people agree or differ opens.
export const showComparisonQuestions = (
  state: ComparisonState,
  filter: DifferenceFilter,
): ComparisonState =>
  state.status === ComparisonStatus.Comparing &&
  state.views.includes(ComparisonView.Questions)
    ? { ...state, view: ComparisonView.Questions, questionFilter: filter }
    : state;
