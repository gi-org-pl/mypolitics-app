import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type {
  AdminQuizFilter,
  AdminTab,
  SurveyReviewStatus,
} from "@/types/admin";

// The admin endpoints of the API, relative to its base address.
export const ADMIN_ENDPOINTS = {
  surveys: "/v1/survey/all",
} as const;

// The context.reason of the API's refusal of an admin role in a session that
// did not start with Google.
export const GOOGLE_SIGN_IN_REQUIRED_REASON = "google_sign_in_required";

// The tabs of the panel, in their order.
export const ADMIN_TABS: { id: AdminTab; label: MessageDescriptor }[] = [
  { id: "quizzes", label: msg`Quizy` },
  { id: "accounts", label: msg`Konta` },
];

export interface AdminQuizFilterEntry {
  id: AdminQuizFilter;
  label: MessageDescriptor;
  statuses: SurveyReviewStatus[]; // the statuses the filter lets through
}

// The filters of the quiz list, in their order; the first is the default:
// what waits for a review.
export const ADMIN_QUIZ_FILTERS: AdminQuizFilterEntry[] = [
  { id: "in-review", label: msg`Do sprawdzenia`, statuses: ["IN_REVIEW"] },
  { id: "approved", label: msg`Opublikowane`, statuses: ["APPROVED"] },
  { id: "draft", label: msg`Szkice`, statuses: ["DRAFT"] },
  {
    id: "all",
    label: msg`Wszystkie`,
    statuses: ["IN_REVIEW", "APPROVED", "DRAFT"],
  },
];

// The words of a review status, shared with the author's own list of
// quizzes. The admin list knows neither the note nor the visibility of a
// quiz, so an approved quiz reads as published there.
export const SURVEY_STATUS_LABELS: Record<
  SurveyReviewStatus,
  MessageDescriptor
> = {
  DRAFT: msg`Szkic`,
  IN_REVIEW: msg`Czeka na sprawdzenie`,
  APPROVED: msg`Opublikowany`,
};
