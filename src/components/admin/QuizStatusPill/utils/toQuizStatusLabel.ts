import type { SurveyReviewStatus } from "@/types/admin";

import type { QuizStatusLabel } from "../QuizStatusPill.types";

const LABELS: Record<
  Exclude<SurveyReviewStatus, "PUBLISHED">,
  QuizStatusLabel
> = {
  DRAFT: "draft",
  BACK_FOR_FIXES: "returned",
  READY_FOR_REVIEW: "in-review",
  NEWER_VERSION_PUBLISHED: "replaced",
  REJECTED: "rejected",
  REMOVED: "removed",
};

// The label of a status: a published quiz that is not listed is reachable
// only by its link. Without what the list does not know, a published quiz
// is published.
export const toQuizStatusLabel = (
  status: SurveyReviewStatus,
  isPublic = true,
): QuizStatusLabel => {
  if (status === "PUBLISHED") return isPublic ? "published" : "link-only";

  return LABELS[status];
};
