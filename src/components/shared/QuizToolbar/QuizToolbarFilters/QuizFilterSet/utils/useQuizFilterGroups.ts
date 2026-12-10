import { useLingui } from "@lingui/react/macro";

import {
  QUIZ_LENGTH_OPTIONS,
  QUIZ_RESULT_KIND_OPTIONS,
  QUIZ_SORT_OPTIONS,
} from "@/constants/quiz-filters";
import { QUIZ_TAG_OPTIONS } from "@/constants/quiz-tags";
import type { QuizResultKind, QuizSort } from "@/types/quiz-catalogue";
import type {
  QuizFilterCounts,
  QuizFilters,
  QuizLength,
} from "@/types/quiz-filters";
import type { QuizTag } from "@/types/quiz-tags";

import type { QuizFilterGroupOption } from "../QuizFilterGroup/QuizFilterGroup.types";

// The options of each group of the filters, translated, with how many
// quizzes each lists and whether it is chosen. The orders have no count. The
// tags are those some quiz of the list has, and a chosen one, so it can be
// taken back; a list without tags has no group of them.
export const useQuizFilterGroups = (
  filters: QuizFilters,
  counts: QuizFilterCounts,
): {
  resultKinds: QuizFilterGroupOption<QuizResultKind>[];
  tags: QuizFilterGroupOption<QuizTag>[];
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
    tags: QUIZ_TAG_OPTIONS.filter(
      ({ value }) =>
        counts.tags[value] !== undefined || filters.tags.includes(value),
    ).map(({ value, label }) => ({
      value,
      label: i18n._(label),
      count: counts.tags[value] ?? 0,
      isChosen: filters.tags.includes(value),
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
