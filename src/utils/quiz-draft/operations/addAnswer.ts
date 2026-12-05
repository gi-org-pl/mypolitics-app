import type { AnswerDraft, QuizDraft } from "@/types/quiz-draft";

import { updateQuestion } from "./updateQuestion";

// Adds an answer at the bottom of a question.
export const addAnswer = (
  draft: QuizDraft,
  questionId: string,
  answer: Omit<AnswerDraft, "position">,
): QuizDraft =>
  updateQuestion(draft, questionId, (question) => ({
    ...question,
    answers: [
      ...question.answers,
      { ...answer, position: question.answers.length },
    ],
  }));
