import type { QuizDraft } from "@/types/quiz-draft";

import { updateAnswer } from "./updateAnswer";

// Sets the weight of an answer: its own `weight` key, kept with no orientation
// matched, and every effect it has. A weight that is not a positive number
// leaves the draft unchanged.
export const setAnswerWeight = (
  draft: QuizDraft,
  questionId: string,
  answerId: string,
  weight: number,
): QuizDraft => {
  if (!(Number.isFinite(weight) && weight > 0)) {
    return draft;
  }

  return updateAnswer(draft, questionId, answerId, (answer) => ({
    ...answer,
    config: [
      ...answer.config.filter(({ key }) => key !== "weight"),
      { key: "weight", value: weight },
    ],
    effects: answer.effects.map((effect) => ({ ...effect, weight })),
  }));
};
