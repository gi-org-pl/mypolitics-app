import { QUIZ_TAG_OPTIONS } from "@/constants/quiz-tags";
import type { QuizTag } from "@/types/quiz-tags";

// The tag of the dictionary a text names, as an address or a control gives
// it; none for any other text, or none at all.
export const toQuizTag = (value?: string | null): QuizTag | undefined =>
  QUIZ_TAG_OPTIONS.find((option) => option.value === value)?.value;
