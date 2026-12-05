import { FEATURED_QUIZ, HOME_QUIZZES } from "@/constants/home";
import type { HomeQuiz } from "@/types/home";

// The landing page offers this many other quizzes.
export const SIMILAR_QUIZ_COUNT = 3;

// The quizzes the section chooses from: the home page's, the featured one
// first.
export const SIMILAR_QUIZ_CANDIDATES: readonly HomeQuiz[] = [
  FEATURED_QUIZ,
  ...HOME_QUIZZES,
];
