import {
  ADMIN_QUIZ_GAP_OPTIONS,
  ADMIN_QUIZ_TABS,
  SURVEY_TYPE_OPTIONS,
} from "@/constants/admin-quizzes";
import {
  QUIZ_SPECIAL_TAG_OPTIONS,
  QUIZ_TAG_OPTIONS,
} from "@/constants/quiz-tags";
import type {
  AdminQuizCounts,
  AdminQuizFilters,
  AdminQuizProject,
} from "@/types/admin-quizzes";

import { listAdminQuizRows } from "./listAdminQuizRows";

// How many rows each tab and each option of the menus would list. The
// options of one group do not narrow each other, as a quiz needs only one of
// them.
export const countAdminQuizzes = (
  projects: readonly AdminQuizProject[],
  filters: AdminQuizFilters,
): AdminQuizCounts => {
  const count = <Value extends string>(
    options: readonly { value: Value }[],
    toChange: (value: Value) => Partial<AdminQuizFilters>,
  ) =>
    Object.fromEntries(
      options.map(({ value }) => [
        value,
        listAdminQuizRows(projects, { ...filters, ...toChange(value) }).length,
      ]),
    ) as Record<Value, number>;

  return {
    tabs: count(ADMIN_QUIZ_TABS, (tab) => ({ tab })),
    topics: count(QUIZ_TAG_OPTIONS, (topic) => ({ topics: [topic] })),
    specialTags: count(QUIZ_SPECIAL_TAG_OPTIONS, (tag) => ({
      specialTags: [tag],
    })),
    types: count(SURVEY_TYPE_OPTIONS, (type) => ({ types: [type] })),
    gaps: count(ADMIN_QUIZ_GAP_OPTIONS, (gap) => ({ gaps: [gap] })),
  };
};
