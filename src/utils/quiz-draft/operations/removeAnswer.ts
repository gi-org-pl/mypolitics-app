import type { QuizDraft } from "@/types/quiz-draft";

import { updateQuestion } from "./updateQuestion";
import { withPositions } from "./withPositions";

// Removes an answer of a question; the positions of the others run from 0.
export const removeAnswer = (
  draft: QuizDraft,
  questionId: string,
  answerId: string,
): QuizDraft =>
  updateQuestion(draft, questionId, (question) => ({
    ...question,
    answers: withPositions(
      question.answers.filter(({ id }) => id !== answerId),
    ),
  }));
