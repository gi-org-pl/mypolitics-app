import type { SurveyReviewStatus } from "@/types/admin";

import type { QuizStatusLabel } from "../QuizStatusPill.types";

// The label of a status: a draft with a note was sent back, and an approved
// quiz that is not listed is reachable only by its link. Without what the
// list does not know, a draft is a draft and an approved quiz is published.
export const toQuizStatusLabel = (
  status: SurveyReviewStatus,
  {
    hasNote = false,
    isPublic = true,
  }: { hasNote?: boolean; isPublic?: boolean },
): QuizStatusLabel => {
  if (status === "IN_REVIEW") return "in-review";
  if (status === "APPROVED") return isPublic ? "published" : "link-only";

  return hasNote ? "returned" : "draft";
};
