import {
  DEFAULT_QUIZ_FILTERS,
  QUIZ_CATEGORY_TABS,
  QUIZ_FILTER_PARAMS,
  QUIZ_LENGTH_OPTIONS,
  QUIZ_RESULT_KIND_OPTIONS,
  QUIZ_SORT_OPTIONS,
  type QuizFilterOption,
} from "@/constants/quiz-filters";
import { QUIZ_TAG_OPTIONS } from "@/constants/quiz-tags";
import type { QuizFilters } from "@/types/quiz-filters";
import { renameLegacyParams } from "@/utils/query-params/renameLegacyParams";

const readOne = <Value extends string>(
  value: string | null,
  options: QuizFilterOption<Value>[],
  fallback: Value,
): Value => options.find((option) => option.value === value)?.value ?? fallback;

// The values of the list that are options, once each, in the order of the
// options.
const readMany = <Value extends string>(
  value: string | null,
  options: QuizFilterOption<Value>[],
): Value[] => {
  const chosen = new Set((value ?? "").split(","));

  return options
    .filter((option) => chosen.has(option.value))
    .map((option) => option.value);
};

// The filters of a quiz list as the address holds them. A parameter that is
// missing, or holds something that is not an option, leaves the default.
export const readQuizFilters = (address: URLSearchParams): QuizFilters => {
  const params = renameLegacyParams(address) ?? address;

  return {
    query: params.get(QUIZ_FILTER_PARAMS.query) ?? DEFAULT_QUIZ_FILTERS.query,
    category: readOne(
      params.get(QUIZ_FILTER_PARAMS.category),
      QUIZ_CATEGORY_TABS,
      DEFAULT_QUIZ_FILTERS.category,
    ),
    resultKinds: readMany(
      params.get(QUIZ_FILTER_PARAMS.resultKinds),
      QUIZ_RESULT_KIND_OPTIONS,
    ),
    tags: readMany(params.get(QUIZ_FILTER_PARAMS.tags), QUIZ_TAG_OPTIONS),
    lengths: readMany(
      params.get(QUIZ_FILTER_PARAMS.lengths),
      QUIZ_LENGTH_OPTIONS,
    ),
    sort: readOne(
      params.get(QUIZ_FILTER_PARAMS.sort),
      QUIZ_SORT_OPTIONS,
      DEFAULT_QUIZ_FILTERS.sort,
    ),
  };
};
