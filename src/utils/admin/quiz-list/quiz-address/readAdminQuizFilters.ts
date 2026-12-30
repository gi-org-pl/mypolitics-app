import {
  ADMIN_QUIZ_GAP_OPTIONS,
  ADMIN_QUIZ_SORT_OPTIONS,
  ADMIN_QUIZ_TABS,
  DEFAULT_ADMIN_QUIZ_FILTERS,
  SURVEY_TYPE_OPTIONS,
} from "@/constants/admin-quizzes";
import { QUERY_PARAMS } from "@/constants/query-params";
import {
  QUIZ_SPECIAL_TAG_OPTIONS,
  QUIZ_TAG_OPTIONS,
} from "@/constants/quiz-tags";
import type { AdminQuizFilters } from "@/types/admin-quizzes";
import { readChosenOptions } from "@/utils/query-params/readChosenOptions";
import { renameLegacyParams } from "@/utils/query-params/renameLegacyParams";

const readOne = <Value extends string>(
  value: string | null,
  options: readonly { value: Value }[],
  fallback: Value,
): Value => options.find((option) => option.value === value)?.value ?? fallback;

// The filters of the panel's quiz list as the address holds them. A
// parameter that is missing, or holds something that is not an option,
// leaves the default.
export const readAdminQuizFilters = (
  address: URLSearchParams,
): AdminQuizFilters => {
  const params = renameLegacyParams(address) ?? address;
  const page = Number(params.get(QUERY_PARAMS.adminPage));

  return {
    tab: readOne(
      params.get(QUERY_PARAMS.adminStatus),
      ADMIN_QUIZ_TABS,
      DEFAULT_ADMIN_QUIZ_FILTERS.tab,
    ),
    query: params.get(QUERY_PARAMS.adminSearch) ?? "",
    topics: readChosenOptions(
      params.get(QUERY_PARAMS.adminTopic),
      QUIZ_TAG_OPTIONS,
    ),
    specialTags: readChosenOptions(
      params.get(QUERY_PARAMS.adminMark),
      QUIZ_SPECIAL_TAG_OPTIONS,
    ),
    types: readChosenOptions(
      params.get(QUERY_PARAMS.adminType)?.toUpperCase() ?? null,
      SURVEY_TYPE_OPTIONS,
    ),
    gaps: readChosenOptions(
      params.get(QUERY_PARAMS.adminGap),
      ADMIN_QUIZ_GAP_OPTIONS,
    ),
    sort: readOne(
      params.get(QUERY_PARAMS.adminSort),
      ADMIN_QUIZ_SORT_OPTIONS,
      DEFAULT_ADMIN_QUIZ_FILTERS.sort,
    ),
    page:
      Number.isSafeInteger(page) && page >= 1
        ? page
        : DEFAULT_ADMIN_QUIZ_FILTERS.page,
  };
};
