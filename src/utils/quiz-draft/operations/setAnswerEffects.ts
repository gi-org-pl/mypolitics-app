import type { QuizDraft } from "@/types/quiz-draft";
import { getAnswerWeight } from "@/utils/quiz-draft/answers/getAnswerWeight";

import { updateAnswer } from "./updateAnswer";

// Matches an answer to exactly these orientations, in this order - what the
// matching hands back after a pick or a removed pill. An effect the answer
// keeps keeps its weight; a new one starts with the answer's weight. Ids the
// draft has no orientation for are skipped, and so is a repeated id.
export const setAnswerEffects = (
  draft: QuizDraft,
  questionId: string,
  answerId: string,
  orientationIds: readonly string[],
): QuizDraft =>
  updateAnswer(draft, questionId, answerId, (answer) => {
    const known = new Set(draft.orientations.map(({ id }) => id));

    return {
      ...answer,
      effects: [...new Set(orientationIds)]
        .filter((id) => known.has(id))
        .map(
          (orientationId) =>
            answer.effects.find(
              (effect) => effect.orientationId === orientationId,
            ) ?? { orientationId, weight: getAnswerWeight(answer) },
        ),
    };
  });
