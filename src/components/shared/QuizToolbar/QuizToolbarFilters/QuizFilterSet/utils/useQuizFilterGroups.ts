import { useLingui } from "@lingui/react/macro";

import {
  QUIZ_LENGTH_OPTIONS,
  QUIZ_RESULT_KIND_OPTIONS,
  QUIZ_SORT_OPTIONS,
} from "@/constants/quiz-filters";
import type { QuizResultKind, QuizSort } from "@/types/quiz-catalogue";
import type {
  QuizFilterCounts,
  QuizFilters,
  QuizLength,
} from "@/types/quiz-filters";

import type { QuizFilterGroupOption } from "../QuizFilterGroup/QuizFilterGroup.types";

// The options of each group of the filters, translated, with how many
// quizzes each lists and whether it is chosen. The orders have no count.
export const useQuizFilterGroups = (
  filters: QuizFilters,
  counts: QuizFilterCounts,
): {
  resultKinds: QuizFilterGroupOption<QuizResultKind>[];
  lengths: QuizFilterGroupOption<QuizLength>[];
  sorts: QuizFilterGroupOption<QuizSort>[];
} => {
  const { i18n } = useLingui();

  return {
    resultKinds: QUIZ_RESULT_KIND_OPTIONS.map(({ value, label }) => ({
      value,
      label: i18n._(label),
      count: counts.resultKinds[value],
      isChosen: filters.resultKinds.includes(value),
    })),
    lengths: QUIZ_LENGTH_OPTIONS.map(({ value, label }) => ({
      value,
      label: i18n._(label),
      count: counts.lengths[value],
      isChosen: filters.lengths.includes(value),
    })),
    sorts: QUIZ_SORT_OPTIONS.map(({ value, label }) => ({
      value,
      label: i18n._(label),
      isChosen: filters.sort === value,
    })),
  };
};
