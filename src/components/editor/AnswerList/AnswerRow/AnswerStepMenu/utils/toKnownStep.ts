import { ANSWER_STEPS } from "@/constants/quiz-draft";

// An answer's step if the step table knows it, else null: the answer is
// shown and offered as a custom answer.
export const toKnownStep = (step: string | null) =>
  step !== null && Object.hasOwn(ANSWER_STEPS, step) ? step : null;
