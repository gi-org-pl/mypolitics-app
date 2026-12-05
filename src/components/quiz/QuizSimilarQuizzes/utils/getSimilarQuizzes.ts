import type { HomeQuiz } from "@/types/home";

import { SIMILAR_QUIZ_COUNT } from "../QuizSimilarQuizzes.constants";

// The quizzes a landing page offers: of the home page's quizzes, the ones the
// app may link to, but not the quiz of the page - first those of its
// category, then the others, each group in the home page's order; three at
// most.
export const getSimilarQuizzes = (
  quizzes: readonly HomeQuiz[],
  slug: string,
  isListed: (slug: string) => boolean,
): HomeQuiz[] => {
  const current = slug.toLowerCase();
  const categories = new Set(
    quizzes.find(({ id }) => id.toLowerCase() === current)?.categories ?? [],
  );
  const offered = quizzes.filter(
    ({ id }) => id.toLowerCase() !== current && isListed(id),
  );
  const isSameCategory = (quiz: HomeQuiz) =>
    quiz.categories.some((category) => categories.has(category));

  return [
    ...offered.filter(isSameCategory),
    ...offered.filter((quiz) => !isSameCategory(quiz)),
  ].slice(0, SIMILAR_QUIZ_COUNT);
};
