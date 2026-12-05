import type { AnswerDraft, QuizDraft } from "@/types/quiz-draft";

import { updateQuestion } from "./updateQuestion";

// The draft with one answer of one question changed.
export const updateAnswer = (
  draft: QuizDraft,
  questionId: string,
  answerId: string,
  change: (answer: AnswerDraft) => AnswerDraft,
): QuizDraft =>
  updateQuestion(draft, questionId, (question) => ({
    ...question,
    answers: question.answers.map((answer) =>
      answer.id === answerId ? change(answer) : answer,
    ),
  }));
