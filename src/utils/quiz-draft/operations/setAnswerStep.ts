import { ANSWER_STEPS } from "@/constants/quiz-draft";
import type { QuizDraft } from "@/types/quiz-draft";
import { getAnswerWeight } from "@/utils/quiz-draft/answers/getAnswerWeight";

import { updateAnswer } from "./updateAnswer";

// Puts an answer on a step of the agreement scale, or makes it a custom
// answer ("~") with `null`. There is no neutral step; any other value
// leaves the draft unchanged.
export const setAnswerStep = (
  draft: QuizDraft,
  questionId: string,
  answerId: string,
  step: string | null,
): QuizDraft => {
  if (step !== null && !Object.hasOwn(ANSWER_STEPS, step)) {
    return draft;
  }

  return updateAnswer(draft, questionId, answerId, (answer) => {
    const config = answer.config.filter(({ key }) => key !== "step");
    const next = {
      ...answer,
      config:
        step === null ? config : [...config, { key: "step", value: step }],
    };

    if (config.some(({ key }) => key === "weight")) {
      return next;
    }

    // Without its own weight, the answer counts as its step's default: the
    // new default becomes its weight, and every effect takes it, so an
    // orientation matched before the change counts the same as one after.
    const weight = getAnswerWeight(next);

    return {
      ...next,
      config: [...next.config, { key: "weight", value: weight }],
      effects: answer.effects.map((effect) => ({ ...effect, weight })),
    };
  });
};
