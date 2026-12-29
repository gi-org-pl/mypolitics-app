import { QUIZ_SPECIAL_TAGS } from "@/constants/quiz-tags";

// Whether one of the tags puts the quiz in a place of the app.
export const hasSpecialTag = (tags: readonly string[]): boolean =>
  tags.some((tag) => Object.hasOwn(QUIZ_SPECIAL_TAGS, tag));
