import type { QuizDraft } from "@/types/quiz-draft";
import { withPositions } from "@/utils/array/withPositions";
import { updateQuestion } from "./updateQuestion";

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
