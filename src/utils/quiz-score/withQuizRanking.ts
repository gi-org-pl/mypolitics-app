import { LEGACY_QUIZ_TAKERS } from "@/constants/legacy-quiz-takers";
import type { QuizListEntry } from "@/types/quiz-catalogue";

import { getQuizBoost } from "./getQuizBoost";
import { getQuizScore } from "./getQuizScore";

// A quiz of the lists with what it is placed by, counted from what the API
// says of it; the score takes the averages for a completion rate or a rating
// the API does not give. A quiz the old site counted (`LEGACY_QUIZ_TAKERS`)
// was moved from there and is not new: its day in the API is the day it was
// moved.
export const withQuizRanking = (
  entry: QuizListEntry,
  now: number,
): QuizListEntry => {
  const { slug, takers: completions = 0, completionRate, rating } = entry;
  const isMoved = Object.hasOwn(LEGACY_QUIZ_TAKERS, slug);
  const score = getQuizScore(
    {
      completions,
      movedCompletions: isMoved ? LEGACY_QUIZ_TAKERS[slug] : 0,
      completionRate,
      rating,
      publishedAt: isMoved ? undefined : entry.publishedAt,
      boost: getQuizBoost(entry.specialTags),
    },
    now,
  );

  return { ...entry, ranking: { score, completions } };
};
