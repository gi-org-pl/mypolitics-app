import type { SurveyReviewStatus } from "@/types/admin";
import type { AdminQuizEntry, AdminQuizGap } from "@/types/admin-quizzes";

// The statuses a quiz stays in for good, so nothing has to be added to it.
const CLOSED_STATUSES: readonly SurveyReviewStatus[] = [
  "REJECTED",
  "REMOVED",
  "NEWER_VERSION_PUBLISHED",
];

// What a quiz still lacks before it can be published.
export const getAdminQuizGaps = ({
  status,
  slugs,
  topics,
}: Pick<AdminQuizEntry, "status" | "slugs" | "topics">): AdminQuizGap[] =>
  CLOSED_STATUSES.includes(status)
    ? []
    : [
        ...(slugs.length === 0 ? (["address"] as const) : []),
        ...(topics.length === 0 ? (["topic"] as const) : []),
      ];
