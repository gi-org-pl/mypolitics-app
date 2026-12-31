import {
  QUIZ_SCORE_BOOSTS,
  QUIZ_SCORE_DEFAULT_BOOST,
} from "@/constants/quiz-score";
import type { QuizSpecialTag } from "@/types/quiz-tags";

// The boost the special tags of a quiz give it: the largest of theirs, or the
// default one when none of them has any.
export const getQuizBoost = (tags: readonly QuizSpecialTag[] = []): number => {
  const boosts = tags.flatMap((tag) => QUIZ_SCORE_BOOSTS[tag] ?? []);

  return boosts.length > 0 ? Math.max(...boosts) : QUIZ_SCORE_DEFAULT_BOOST;
};
