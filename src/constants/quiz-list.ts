import type { QuizSpecialTag } from "@/types/quiz-tags";

// The special tags the lists of the app are asked for by: one request brings
// the quizzes of every one of them, and each place picks its own.
export const QUIZ_LIST_TAGS: readonly QuizSpecialTag[] = [
  "listing",
  "hero",
  "featured",
  "edu-programme",
  "edu-partner",
];

// How long the list is kept before a page asks for it again: as long as the
// API lets its reply be kept.
export const QUIZ_LIST_MAX_AGE_MS = 5 * 60 * 1000;

// How many quizzes are asked for their details at the same time.
export const QUIZ_LIST_DETAILS_LIMIT = 5;

// How long the details of one quiz are waited for: the list is shown only once
// they are read or given up, and a card can do without them.
export const QUIZ_LIST_DETAILS_TIMEOUT_MS = 5000;

// How long the file of the build is waited for: it only fills the time until
// the API answers.
export const QUIZ_LIST_SNAPSHOT_TIMEOUT_MS = 5000;
