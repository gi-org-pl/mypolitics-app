import type { MyQuizStatus } from "@/types/my-quizzes";

// The endpoints of the quizzes a signed-in person owns. The list and the
// status change go with the session cookie; the result count is public.
export const OWNER_QUIZ_ENDPOINTS = {
  owned: "/v1/account/me/surveys",
  status: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/status`,
  stats: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/stats`,
} as const;

// The author's quiz list puts first what needs them: a returned quiz, then the
// drafts, then what waits for a reviewer, then what is out.
export const MY_QUIZ_STATUS_ORDER: readonly MyQuizStatus[] = [
  "returned",
  "draft",
  "in-review",
  "published",
  "unlisted",
];
