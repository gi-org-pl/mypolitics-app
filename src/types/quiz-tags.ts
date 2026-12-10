import type { QUIZ_TAGS } from "@/constants/quiz-tags";

// A tag of a quiz the app knows: an id of QUIZ_TAGS, as the API stores it.
// The API may hold others, set by hand; the app does not offer them.
export type QuizTag = keyof typeof QUIZ_TAGS;
