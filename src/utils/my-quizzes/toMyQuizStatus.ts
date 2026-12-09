import type { MyQuizStatus, OwnedQuizStatus } from "@/types/my-quizzes";

// The author's word for the status the API keeps: a draft with a reviewer's
// note was returned, an approved quiz is either on the public list or
// reachable only by its link.
export const toMyQuizStatus = (
  status: OwnedQuizStatus,
  isPublic: boolean,
  reviewNote?: string,
): MyQuizStatus => {
  switch (status) {
    case "DRAFT":
      return reviewNote ? "returned" : "draft";
    case "IN_REVIEW":
      return "in-review";
    case "APPROVED":
      return isPublic ? "published" : "unlisted";
  }
};
