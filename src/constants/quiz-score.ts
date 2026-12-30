import type { QuizSpecialTag } from "@/types/quiz-tags";

// The numbers of the quality score of a quiz (`getQuizScore`), which orders
// the quiz lists. All of them are the proposal of the product document
// `modules/quiz/community/quality-score.md`, to be tuned on live data.

// How much each input weighs; together they make 1.
export const QUIZ_SCORE_WEIGHTS = {
  volume: 0.3,
  completionRate: 0.3,
  rating: 0.3,
  recency: 0.1,
} as const;

// With this many completions the volume of a quiz is full.
export const QUIZ_SCORE_FULL_VOLUME = 1000;

// Below this many completions the completion rate and the rating of a quiz
// say nothing yet.
export const QUIZ_SCORE_MIN_COMPLETIONS = 50;

// What a quiz has in place of a completion rate or a rating that is not known.
export const QUIZ_SCORE_AVERAGES = {
  completionRate: 0.6, // of those who start a quiz
  rating: 7, // on the scale up to QUIZ_SCORE_MAX_RATING
} as const;

export const QUIZ_SCORE_MAX_RATING = 10;

// The head start of a new quiz fades to nothing in this many days.
export const QUIZ_SCORE_RECENCY_DAYS = 30;

// The multiplier of a quiz the administrators put forward, by its special tag.
export const QUIZ_SCORE_BOOSTS: Partial<Record<QuizSpecialTag, number>> = {
  hero: 1.5,
  featured: 1.25,
};
export const QUIZ_SCORE_DEFAULT_BOOST = 1;
