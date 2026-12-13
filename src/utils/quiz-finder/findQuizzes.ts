import {
  QUIZ_FINDER_RELEVANCE_SHARE,
  QUIZ_FINDER_RESULT_LIMITS,
} from "@/constants/quiz-finder";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizFinderQuestion } from "@/types/quiz-finder";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";

import { getQuizFinderScore } from "./getQuizFinderScore";

const isFeatured = (quiz: QuizCatalogueEntry) =>
  quiz.specialTags?.includes("featured") === true;

// The quizzes of a catalogue for the answers of the finder, the best fit
// first. Quizzes that fit equally well go featured first, then the most
// taken. The list holds the quizzes that score at least a share of the best
// score, never fewer than the minimum (the next best fill it) and never more
// than the maximum. When nothing was asked of a quiz, all of them fit
// equally, so the list is the featured quizzes, then the most popular.
export const findQuizzes = (
  catalogue: readonly QuizCatalogueEntry[],
  questions: readonly QuizFinderQuestion[],
  answerIds: readonly string[],
): QuizCatalogueEntry[] => {
  const scored = sortQuizzes(catalogue, "popular")
    .map((quiz) => ({
      quiz,
      score: getQuizFinderScore(quiz, questions, answerIds),
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        Number(isFeatured(b.quiz)) - Number(isFeatured(a.quiz)),
    );
  const best = scored[0]?.score ?? 0;
  const relevant = scored.filter(
    ({ score }) => score >= best * QUIZ_FINDER_RELEVANCE_SHARE,
  ).length;
  const count = Math.min(
    Math.max(relevant, QUIZ_FINDER_RESULT_LIMITS.min),
    QUIZ_FINDER_RESULT_LIMITS.max,
  );

  return scored.slice(0, count).map(({ quiz }) => quiz);
};
