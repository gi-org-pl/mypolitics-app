import type { MyQuiz, MyQuizStatus, OwnedQuiz } from "@/types/my-quizzes";

const toStatus = (quiz: OwnedQuiz, note?: string): MyQuizStatus => {
  switch (quiz.status) {
    case "DRAFT":
      return note ? "returned" : "draft";
    case "IN_REVIEW":
      return "in-review";
    case "APPROVED":
      return quiz.isPublic ? "published" : "unlisted";
  }
};

// A quiz of the account as an entry of the author's quiz list. The API gives no time of
// the last change yet, so the quiz counts as changed when it was created.
export const toMyQuizFromOwned = (quiz: OwnedQuiz): MyQuiz => {
  const reviewNote = quiz.reviewNote?.trim() || undefined;

  return {
    id: quiz.id,
    source: "account",
    title: quiz.title.trim() || undefined,
    status: toStatus(quiz, reviewNote),
    reviewNote,
    changedAt: quiz.createdAt,
  };
};
