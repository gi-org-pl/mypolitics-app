import type { MyQuizStatus, OwnedQuizStatus } from "@/types/my-quizzes";

// The author's word for the status the API keeps. A published quiz is
// either on the public list or reachable only by its link; one its newer
// version replaced is an older version, which the list shows greyed out.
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
      return isPublic ? "published" : "unlisted";
    case "NEWER_VERSION_PUBLISHED":
      return "replaced";
    case "REJECTED":
      return "rejected";
    case "REMOVED":
      return "removed";
  }
};
