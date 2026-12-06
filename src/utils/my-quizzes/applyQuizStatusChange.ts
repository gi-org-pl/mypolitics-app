import type { MyQuiz, QuizStatusChange } from "@/types/my-quizzes";

import { toMyQuizStatus } from "./toMyQuizStatus";

// A quiz of the account as it is after the owner sent it for review or took
// it back: the status and the note the API answered with. Whether an
// approved quiz is public is not in the answer, so it keeps what it was.
export const applyQuizStatusChange = (
  quiz: MyQuiz,
  change: QuizStatusChange,
): MyQuiz => {
  const reviewNote = change.reviewNote?.trim() || undefined;

  return {
    ...quiz,
    status: toMyQuizStatus(
      change.status,
      quiz.status !== "unlisted",
      reviewNote,
    ),
    reviewNote,
  };
};
