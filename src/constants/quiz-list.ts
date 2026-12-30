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

// How long each request about one quiz of the list is waited for: the list is
// shown only once all of them are answered or given up.
export const QUIZ_LIST_DETAILS_TIMEOUT_MS = 5000;

// How long the file of the build is waited for: it only fills the time until
// the API answers.
export const QUIZ_LIST_SNAPSHOT_TIMEOUT_MS = 5000;

// The heading of a quiz list, the same on the home page and on /quizzes.
export const QUIZ_LIST_HEADING_CLASS_NAME =
  "font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12";
