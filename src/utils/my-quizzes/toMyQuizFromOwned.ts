import type { MyQuiz, OwnedQuiz } from "@/types/my-quizzes";

import { toMyQuizStatus } from "./toMyQuizStatus";

// A quiz of the account as an entry of the author's quiz list. The API gives
// no time of the last change yet, so the quiz counts as changed when it was
// created. A published quiz has the address of its page: its main slug, or
// its identifier while it has none. It names the version it was made from.
export const toMyQuizFromOwned = (quiz: OwnedQuiz): MyQuiz => {
  const reviewNote = quiz.reviewNote?.trim() || undefined;

  return {
    id: quiz.id,
    source: "account",
    title: quiz.title.trim() || undefined,
    status: toMyQuizStatus(quiz.status, quiz.isPublic),
    reviewNote,
    ...(quiz.status === "PUBLISHED" && {
      address: quiz.slugs?.[0] ?? quiz.id,
    }),
    changedAt: quiz.createdAt,
    version: {
      id: quiz.id,
      ...(quiz.previousVersionId && {
        previousVersionId: quiz.previousVersionId,
      }),
      createdAt: quiz.createdAt,
    },
  };
};
