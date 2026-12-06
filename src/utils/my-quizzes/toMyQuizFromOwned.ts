import type { MyQuiz, OwnedQuiz } from "@/types/my-quizzes";

import { toMyQuizStatus } from "./toMyQuizStatus";

// A quiz of the account as an entry of the author's quiz list. The API gives no time of
// the last change yet, so the quiz counts as changed when it was created.
export const toMyQuizFromOwned = (quiz: OwnedQuiz): MyQuiz => {
  const reviewNote = quiz.reviewNote?.trim() || undefined;

  return {
    id: quiz.id,
    source: "account",
    title: quiz.title.trim() || undefined,
    status: toMyQuizStatus(quiz.status, quiz.isPublic, reviewNote),
    reviewNote,
    changedAt: quiz.createdAt,
  };
};
