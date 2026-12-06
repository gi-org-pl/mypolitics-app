import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

import { SIMILAR_QUIZ_COUNT } from "../QuizSimilarQuizzes.constants";

// The quizzes a landing page offers: of the catalogue's quizzes, the ones the
// app may link to, but not the quiz of the page - first those of its
// category, then the others, each group in the order of the list; three at
// most.
export const getSimilarQuizzes = (
  quizzes: readonly QuizCatalogueEntry[],
  slug: string,
  isListed: (slug: string) => boolean,
): QuizCatalogueEntry[] => {
  const current = slug.toLowerCase();
  const category = quizzes.find((quiz) => quiz.slug === current)?.category;
  const offered = quizzes.filter(
    (quiz) => quiz.slug !== current && isListed(quiz.slug),
  );
  const isSameCategory = (quiz: QuizCatalogueEntry) =>
    quiz.category === category;

  return [
    ...offered.filter(isSameCategory),
    ...offered.filter((quiz) => !isSameCategory(quiz)),
  ].slice(0, SIMILAR_QUIZ_COUNT);
};
