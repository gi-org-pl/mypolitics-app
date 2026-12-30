import type { SurveyReviewStatus } from "@/types/admin";
import type { MyQuizStatus } from "@/types/my-quizzes";

const LABELS: Record<Exclude<SurveyReviewStatus, "PUBLISHED">, MyQuizStatus> = {
  DRAFT: "draft",
  BACK_FOR_FIXES: "returned",
  READY_FOR_REVIEW: "in-review",
  NEWER_VERSION_PUBLISHED: "replaced",
  REJECTED: "rejected",
  REMOVED: "removed",
};

// The status as the author's own list names it: a published quiz that is not
// listed is reachable only by its link.
export const toQuizStatusLabel = (
  status: SurveyReviewStatus,
  isPublic = true,
): MyQuizStatus => {
  if (status === "PUBLISHED") return isPublic ? "published" : "unlisted";

  return LABELS[status];
};
