import type { MyQuizStatus, OwnedQuizStatus } from "@/types/my-quizzes";

// The author's word for the status the API keeps. A published quiz is
// either on the public list or reachable only by its link; one its newer
// version replaced was published too (the list leaves it out, see
// `MY_QUIZZES_HIDDEN_STATUSES`).
export const toMyQuizStatus = (
  status: OwnedQuizStatus,
  isPublic: boolean,
): MyQuizStatus => {
  switch (status) {
    case "DRAFT":
      return "draft";
    case "BACK_FOR_FIXES":
      return "returned";
    case "READY_FOR_REVIEW":
      return "in-review";
    case "PUBLISHED":
    case "NEWER_VERSION_PUBLISHED":
      return isPublic ? "published" : "unlisted";
    case "REJECTED":
      return "rejected";
    case "REMOVED":
      return "removed";
  }
};
