import {
  DEFAULT_QUIZ_FILTERS,
  QUIZ_FILTER_PARAMS,
} from "@/constants/quiz-filters";
import type { QuizFilters } from "@/types/quiz-filters";

// The filters of a quiz list as address parameters, read back by
// readQuizFilters. What is left at its default is left out, so a list with
// nothing narrowed has a clean address.
export const toQuizFilterParams = (filters: QuizFilters): URLSearchParams => {
  const params = new URLSearchParams();
  const query = filters.query.trim();

  if (query) params.set(QUIZ_FILTER_PARAMS.query, query);
  if (filters.category !== DEFAULT_QUIZ_FILTERS.category)
    params.set(QUIZ_FILTER_PARAMS.category, filters.category);
  if (filters.resultKinds.length > 0)
    params.set(QUIZ_FILTER_PARAMS.resultKinds, filters.resultKinds.join(","));
  if (filters.lengths.length > 0)
    params.set(QUIZ_FILTER_PARAMS.lengths, filters.lengths.join(","));
  if (filters.sort !== DEFAULT_QUIZ_FILTERS.sort)
    params.set(QUIZ_FILTER_PARAMS.sort, filters.sort);

  return params;
};
