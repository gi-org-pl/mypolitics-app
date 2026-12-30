import type { QuizListEntry } from "@/types/quiz-catalogue";

import { SIMILAR_QUIZ_COUNT } from "../QuizSimilarQuizzes.constants";

// The quizzes a landing page offers: those of the lists but the quiz of the
// page, known by its slug or its identifier - first those of its category,
// then the others, each group in the order of the list; three at most. The
// quizzes the person has finished (`finishedIds`) come after all the rest.
export const getSimilarQuizzes = (
  quizzes: readonly QuizListEntry[],
  slug: string,
  finishedIds: ReadonlySet<string>,
): QuizListEntry[] => {
  const current = slug.toLowerCase();
  const isCurrent = (quiz: QuizListEntry) =>
    quiz.slug === current || quiz.surveyId === current;
  const category = quizzes.find(isCurrent)?.category;
  const getPlace = (quiz: QuizListEntry) =>
    (finishedIds.has(quiz.surveyId) ? 2 : 0) +
    (quiz.category === category ? 0 : 1);

  return quizzes
    .filter((quiz) => !isCurrent(quiz))
    .sort((a, b) => getPlace(a) - getPlace(b))
    .slice(0, SIMILAR_QUIZ_COUNT);
};
