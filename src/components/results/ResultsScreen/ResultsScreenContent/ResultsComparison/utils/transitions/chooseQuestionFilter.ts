import type { DifferenceFilter } from "@/types/comparison";

import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";

// Which questions the questions view of a running comparison lists.
export const chooseQuestionFilter = (
  state: ComparisonState,
  filter: DifferenceFilter,
): ComparisonState =>
  state.status === ComparisonStatus.Comparing
    ? { ...state, questionFilter: filter }
    : state;
