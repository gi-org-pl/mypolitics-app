import { FEATURED_QUIZ, HOME_QUIZZES } from "@/constants/home";
import type { HomeQuiz } from "@/types/home";

// The quiz of the home page with a slug, whatever its letter case: the
// featured one or one of the list.
export const findHomeQuiz = (slug?: string): HomeQuiz | undefined => {
  const wanted = slug?.toLowerCase();

  return [FEATURED_QUIZ, ...HOME_QUIZZES].find(({ id }) => id === wanted);
};
