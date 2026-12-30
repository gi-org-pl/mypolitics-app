import type { QuizDraftTab } from "@/types/quiz-draft";

// Nothing is left to do in a quiz that is only read.
export const VIEWER_COUNTS: Record<QuizDraftTab, number> = {
  basics: 0,
  questions: 0,
  results: 0,
};

// Everything here is read-only, so the question cards are not dimmed.
export const VIEWER_CLASS_NAME =
  "flex w-full flex-col bg-white [--editor-read-only-opacity:1] md:rounded-3xl md:border md:border-gi-dark-ash";
