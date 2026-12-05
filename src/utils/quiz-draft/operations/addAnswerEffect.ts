import type { QuizDraft } from "@/types/quiz-draft";
import { getAnswerWeight } from "@/utils/quiz-draft/answers/getAnswerWeight";

import { updateAnswer } from "./updateAnswer";

// Matches an answer to an orientation of the draft. The new effect starts with
// the answer's weight; an orientation the answer already feeds, or one the
// draft does not have, leaves the draft unchanged.
export const addAnswerEffect = (
  draft: QuizDraft,
  questionId: string,
  answerId: string,
  orientationId: string,
): QuizDraft =>
  draft.orientations.some(({ id }) => id === orientationId)
    ? updateAnswer(draft, questionId, answerId, (answer) =>
        answer.effects.some((effect) => effect.orientationId === orientationId)
          ? answer
          : {
              ...answer,
              effects: [
                ...answer.effects,
                { orientationId, weight: getAnswerWeight(answer) },
              ],
            },
      )
    : draft;
