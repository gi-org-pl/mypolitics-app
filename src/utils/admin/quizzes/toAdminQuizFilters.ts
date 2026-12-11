import { ADMIN_QUIZ_FILTERS } from "@/constants/admin";
import type { AdminQuizFilters } from "@/types/admin";
import { toQuizTag } from "@/utils/quiz-tags/toQuizTag";

// The filter (?status=), the topic (?temat=), the search (?q=) and the page
// (?page=) of the quiz list read from its address. A filter the panel does
// not have, or none, is the default - what waits for a review - a topic that
// is not a tag of the dictionary is none, and a page that is not a whole
// number from 1 is the first.
export const toAdminQuizFilters = (
  params: URLSearchParams,
): AdminQuizFilters => {
  const status = params.get("status");
  const page = Number(params.get("page"));

  return {
    filter:
      ADMIN_QUIZ_FILTERS.find((filter) => filter.id === status)?.id ??
      ADMIN_QUIZ_FILTERS[0].id,
    tag: toQuizTag(params.get("temat")),
    search: params.get("q") ?? "",
    page: Number.isSafeInteger(page) && page >= 1 ? page : 1,
  };
};
