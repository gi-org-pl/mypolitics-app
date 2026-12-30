import { QUIZ_SCORE_RECENCY_DAYS } from "@/constants/quiz-score";

const DAY_MS = 24 * 60 * 60 * 1000;

// How new a quiz is: 1 on its first day, less with every whole day, 0 from
// `QUIZ_SCORE_RECENCY_DAYS` on. A quiz whose day is not known is not new.
export const getQuizRecency = (
  publishedAt: string | undefined,
  now: number,
): number => {
  const publishedTime = Date.parse(publishedAt ?? "");

  if (Number.isNaN(publishedTime)) return 0;

  const days = Math.max(Math.floor((now - publishedTime) / DAY_MS), 0);

  return Math.max(1 - days / QUIZ_SCORE_RECENCY_DAYS, 0);
};
