import { PATHS } from "@/constants/paths";
import type { QuizFilters } from "@/types/quiz-filters";

import { toQuizFilterParams } from "./toQuizFilterParams";

// The address of the list of all quizzes narrowed by these filters, so that
// a link to it carries the search and the filters of the list it leaves. The
// search goes without the space around it, which a person may still be
// typing.
export const toQuizListHref = (filters: QuizFilters): string => {
  const search = toQuizFilterParams({
    ...filters,
    query: filters.query.trim(),
  }).toString();

  return search ? `${PATHS.quizzes}?${search}` : PATHS.quizzes;
};
