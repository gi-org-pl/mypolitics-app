import { QUIZ_LENGTH_LIMITS } from "@/constants/quiz-filters";
import type { QuizLength } from "@/types/quiz-filters";

// The length a quiz of so many minutes falls into; a quiz whose time is not
// known falls into none.
export const getQuizLength = (minutes?: number): QuizLength | undefined => {
  if (minutes === undefined || minutes <= 0) return undefined;
  if (minutes <= QUIZ_LENGTH_LIMITS.short) return "short";
  if (minutes <= QUIZ_LENGTH_LIMITS.medium) return "medium";

  return "long";
};
