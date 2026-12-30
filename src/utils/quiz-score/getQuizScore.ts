import {
  QUIZ_SCORE_AVERAGES,
  QUIZ_SCORE_DEFAULT_BOOST,
  QUIZ_SCORE_FULL_VOLUME,
  QUIZ_SCORE_MAX_RATING,
  QUIZ_SCORE_MIN_COMPLETIONS,
  QUIZ_SCORE_WEIGHTS,
} from "@/constants/quiz-score";
import type { QuizScoreInputs } from "@/types/quiz-score";

import { getQuizRecency } from "./getQuizRecency";

const toShare = (value: number) => Math.min(Math.max(value, 0), 1);

// The quality score of a quiz, 0 to 100 before the boost, with two decimals.
// Each input is brought to 0-1 and weighed (`QUIZ_SCORE_WEIGHTS`). A completion
// rate or a rating that is not known, or that too few completions stand
// behind, is the average of the platform. What the quiz is about, and what its
// takers answered, is no input.
export const getQuizScore = (
  {
    completions = 0,
    movedCompletions = 0,
    completionRate = QUIZ_SCORE_AVERAGES.completionRate,
    rating = QUIZ_SCORE_AVERAGES.rating,
    publishedAt,
    boost = QUIZ_SCORE_DEFAULT_BOOST,
  }: QuizScoreInputs,
  now: number,
): number => {
  const isProven = completions - movedCompletions >= QUIZ_SCORE_MIN_COMPLETIONS;
  const known = isProven ? { completionRate, rating } : QUIZ_SCORE_AVERAGES;
  const quality =
    QUIZ_SCORE_WEIGHTS.volume * toShare(completions / QUIZ_SCORE_FULL_VOLUME) +
    QUIZ_SCORE_WEIGHTS.completionRate * toShare(known.completionRate) +
    QUIZ_SCORE_WEIGHTS.rating * toShare(known.rating / QUIZ_SCORE_MAX_RATING) +
    QUIZ_SCORE_WEIGHTS.recency * getQuizRecency(publishedAt, now);

  return Math.round(quality * boost * 10_000) / 100;
};
