import { useLingui } from "@lingui/react/macro";

import {
  QUIZ_LENGTH_OPTIONS,
  QUIZ_RESULT_KIND_OPTIONS,
  QUIZ_SORT_OPTIONS,
} from "@/constants/quiz-filters";
import { QUIZ_TAG_OPTIONS } from "@/constants/quiz-tags";
import type { QuizFilterCounts, QuizFilters } from "@/types/quiz-filters";

import type { QuizToolbarGroups } from "../QuizToolbar.types";

// The options of each filter, translated, with how many quizzes each lists
// and whether it is chosen. The orders have no count. The tags are those
// some quiz of the list has, and a chosen one, so it can be taken back.
// Until the quizzes are read there are no counts and every tag is listed, so
// the row of topics takes its place from the start.
export const useQuizFilterGroups = (
  filters: QuizFilters,
  counts?: QuizFilterCounts,
): QuizToolbarGroups => {
  const { i18n } = useLingui();

  return {
    resultKinds: QUIZ_RESULT_KIND_OPTIONS.map(({ value, label, icon }) => ({
      value,
      label: i18n._(label),
      icon,
      count: counts?.resultKinds[value],
      isChosen: filters.resultKinds.includes(value),
    })),
    tags: QUIZ_TAG_OPTIONS.filter(
      ({ value }) =>
        !counts ||
        counts.tags[value] !== undefined ||
        filters.tags.includes(value),
    ).map(({ value, label, icon }) => ({
      value,
      label: i18n._(label),
      icon,
      isChosen: filters.tags.includes(value),
    })),
    lengths: QUIZ_LENGTH_OPTIONS.map(({ value, label, icon }) => ({
      value,
      label: i18n._(label),
      icon,
      count: counts?.lengths[value],
      isChosen: filters.lengths.includes(value),
    })),
    sorts: QUIZ_SORT_OPTIONS.map(({ value, label }) => ({
      value,
      label: i18n._(label),
      isChosen: filters.sort === value,
    })),
  };
};
