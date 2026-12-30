import { useLingui } from "@lingui/react/macro";

import {
  ADMIN_QUIZ_GAP_OPTIONS,
  SURVEY_TYPE_OPTIONS,
} from "@/constants/admin-quizzes";
import {
  QUIZ_SPECIAL_TAG_OPTIONS,
  QUIZ_TAG_OPTIONS,
} from "@/constants/quiz-tags";
import type { AdminQuizCounts, AdminQuizFilters } from "@/types/admin-quizzes";
import { listAdminQuizSortOptions } from "@/utils/admin/quiz-list/listAdminQuizSortOptions";

import type { AdminQuizFilterGroups } from "../AdminQuizToolbar.types";
import { toAdminQuizFilterOptions } from "./toAdminQuizFilterOptions";

// The options of each filter of the panel's list, translated, with how many
// quizzes each lists and whether it is chosen.
export const useAdminQuizFilterGroups = (
  { topics, specialTags, types, gaps, sort }: AdminQuizFilters,
  counts: AdminQuizCounts | undefined,
  hasSolves: boolean,
): AdminQuizFilterGroups => {
  const { i18n } = useLingui();

  return {
    gaps: toAdminQuizFilterOptions(
      ADMIN_QUIZ_GAP_OPTIONS,
      gaps,
      counts?.gaps,
      i18n,
    ),
    topics: toAdminQuizFilterOptions(
      QUIZ_TAG_OPTIONS,
      topics,
      counts?.topics,
      i18n,
    ),
    specialTags: toAdminQuizFilterOptions(
      QUIZ_SPECIAL_TAG_OPTIONS,
      specialTags,
      counts?.specialTags,
      i18n,
    ),
    types: toAdminQuizFilterOptions(
      SURVEY_TYPE_OPTIONS,
      types,
      counts?.types,
      i18n,
    ),
    sorts: listAdminQuizSortOptions(hasSolves).map(({ value, label }) => ({
      value,
      label: i18n._(label),
      isChosen: sort === value,
    })),
  };
};
