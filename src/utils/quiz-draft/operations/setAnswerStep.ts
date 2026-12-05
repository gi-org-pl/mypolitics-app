import { ANSWER_STEPS } from "@/constants/quiz-draft";
import type { QuizDraft } from "@/types/quiz-draft";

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

    return {
      ...answer,
      config:
        step === null ? config : [...config, { key: "step", value: step }],
    };
  });
};
