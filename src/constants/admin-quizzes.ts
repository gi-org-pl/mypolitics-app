import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { SURVEY_REVIEW_STATUSES } from "@/constants/admin";
import {
  QUIZ_OPTION_COLORS,
  type QuizIconOption,
} from "@/constants/quiz-filters";
import type { SurveyReviewStatus, SurveyType } from "@/types/admin";
import type {
  AdminQuizFilters,
  AdminQuizGap,
  AdminQuizSort,
  AdminQuizTab,
} from "@/types/admin-quizzes";

export interface AdminQuizTabEntry {
  value: AdminQuizTab;
  label: MessageDescriptor;
  statuses: readonly SurveyReviewStatus[]; // the statuses the tab lets through
}

// The tabs of the quiz list, in their order; the first is the default.
// Drafts are with their authors, sent back or not; closed are the quizzes
// the review ended for good and the versions newer ones replaced.
export const ADMIN_QUIZ_TABS: readonly AdminQuizTabEntry[] = [
  {
    value: "in-review",
    label: msg`Do sprawdzenia`,
    statuses: ["READY_FOR_REVIEW"],
  },
  { value: "approved", label: msg`Opublikowane`, statuses: ["PUBLISHED"] },
  {
    value: "draft",
    label: msg`Szkice`,
    statuses: ["DRAFT", "BACK_FOR_FIXES"],
  },
  {
    value: "closed",
    label: msg`Zamknięte`,
    statuses: ["REJECTED", "REMOVED", "NEWER_VERSION_PUBLISHED"],
  },
  { value: "all", label: msg`Wszystkie`, statuses: SURVEY_REVIEW_STATUSES },
];

export const DEFAULT_ADMIN_QUIZ_FILTERS: AdminQuizFilters = {
  tab: "in-review",
  query: "",
  topics: [],
  specialTags: [],
  types: [],
  gaps: [],
  sort: "newest",
  page: 1,
};

// Nothing chosen in the menus.
export const NO_ADMIN_QUIZ_FILTERS = {
  topics: [],
  specialTags: [],
  types: [],
  gaps: [],
} satisfies Partial<AdminQuizFilters>;

export interface AdminQuizSortOption {
  value: AdminQuizSort;
  label: MessageDescriptor;
}

export const ADMIN_QUIZ_SORT_OPTIONS: readonly AdminQuizSortOption[] = [
  { value: "newest", label: msg`Najnowsze` },
  { value: "oldest", label: msg`Najstarsze` },
  { value: "most-solved", label: msg`Najwięcej rozwiązań` },
  { value: "least-solved", label: msg`Najmniej rozwiązań` },
  { value: "title", label: msg`Tytuł A-Z` },
  { value: "title-desc", label: msg`Tytuł Z-A` },
];

// The orders that need the number of solves.
export const ADMIN_QUIZ_SOLVES_SORTS: readonly AdminQuizSort[] = [
  "most-solved",
  "least-solved",
];

export const SURVEY_TYPE_OPTIONS: QuizIconOption<SurveyType>[] = [
  {
    value: "OFFICIAL",
    label: msg`Oficjalne`,
    icon: { kind: "set", id: "fa-award", color: QUIZ_OPTION_COLORS.blue },
  },
  {
    value: "COMMUNITY",
    label: msg`Społecznościowe`,
    icon: {
      kind: "set",
      id: "fa-people-group",
      color: QUIZ_OPTION_COLORS.green,
    },
  },
];

export const ADMIN_QUIZ_GAP_OPTIONS: QuizIconOption<AdminQuizGap>[] = [
  {
    value: "address",
    label: msg`Adres`,
    icon: { kind: "set", id: "fa-link-slash", color: QUIZ_OPTION_COLORS.red },
  },
  {
    value: "topic",
    label: msg`Temat`,
    icon: {
      kind: "set",
      id: "fa-comment-slash",
      color: QUIZ_OPTION_COLORS.orange,
    },
  },
];

// How many rows one page of the list shows.
export const ADMIN_QUIZZES_PER_PAGE = 20;
