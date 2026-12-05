import { ANSWER_STEPS, CUSTOM_ANSWER_WEIGHT } from "@/constants/quiz-draft";
import type { AnswerDraft } from "@/types/quiz-draft";

import { readConfig } from "@/utils/quiz-draft/keys/readConfig";

// The weight of an answer: its own `weight` key, kept even with no orientation
// matched; else the default of its scale step; else that of a custom answer.
export const getAnswerWeight = (
  answer: Pick<AnswerDraft, "config">,
): number => {
  const weight = readConfig("answer", answer.config, "weight");

  if (typeof weight === "number" && weight > 0) {
    return weight;
  }

  const step = readConfig("answer", answer.config, "step");

  return typeof step === "string" && Object.hasOwn(ANSWER_STEPS, step)
    ? ANSWER_STEPS[step].defaultWeight
    : CUSTOM_ANSWER_WEIGHT;
};
