import { ANSWER_STEPS } from "@/constants/quiz-draft";
import type { AnswerDraft } from "@/types/quiz-draft";

import { readConfig } from "@/utils/quiz-draft/keys/readConfig";

// An answer with no step of the agreement scale is a custom answer - shown
// with "~". There is no neutral step.
export const isCustomAnswer = (
  answer: Pick<AnswerDraft, "config">,
): boolean => {
  const step = readConfig("answer", answer.config, "step");

  return !(typeof step === "string" && Object.hasOwn(ANSWER_STEPS, step));
};
