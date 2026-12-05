import type { QuizDraft } from "@/types/quiz-draft";

import { updateAnswer } from "./updateAnswer";

// Unmatches an answer from an orientation. Its weight stays on the answer.
export const removeAnswerEffect = (
  draft: QuizDraft,
  questionId: string,
  answerId: string,
  orientationId: string,
): QuizDraft =>
  updateAnswer(draft, questionId, answerId, (answer) => ({
    ...answer,
    effects: answer.effects.filter(
      (effect) => effect.orientationId !== orientationId,
    ),
  }));
