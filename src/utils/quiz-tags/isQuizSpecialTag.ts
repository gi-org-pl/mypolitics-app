import { QUIZ_SPECIAL_TAGS } from "@/constants/quiz-tags";
import type { QuizSpecialTag } from "@/types/quiz-tags";

// Whether a tag of the API is one of the special tags of the app.
export const isQuizSpecialTag = (value: unknown): value is QuizSpecialTag =>
  typeof value === "string" && Object.hasOwn(QUIZ_SPECIAL_TAGS, value);
