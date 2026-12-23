import type { QuizListEntry } from "@/types/quiz-catalogue";

import { SIMILAR_QUIZ_COUNT } from "../QuizSimilarQuizzes.constants";

// The quizzes a landing page offers: those of the lists but the quiz of the
// page, known by its slug or its identifier - first those of its category,
// then the others, each group in the order of the list; three at most.
export const getSimilarQuizzes = (
  quizzes: readonly QuizListEntry[],
  slug: string,
): QuizListEntry[] => {
  const current = slug.toLowerCase();
  const isCurrent = (quiz: QuizListEntry) =>
    quiz.slug === current || quiz.surveyId === current;
  const category = quizzes.find(isCurrent)?.category;
  const offered = quizzes.filter((quiz) => !isCurrent(quiz));
  const isSameCategory = (quiz: QuizListEntry) => quiz.category === category;

  return [
    ...offered.filter(isSameCategory),
    ...offered.filter((quiz) => !isSameCategory(quiz)),
  ].slice(0, SIMILAR_QUIZ_COUNT);
};
