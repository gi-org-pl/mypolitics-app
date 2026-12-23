import { SAMPLE_ANSWERS } from "@/constants/module-scene";

import { EARNED_POINTS, MISSED_POINTS } from "../TraitsScene.constants";

// The points of the questions of a trait after sample answers, given as
// places on the answer scale. The questions are asked in turns, and an
// answer takes the place of the earlier one to the same question.
export const getQuestionPoints = (
  isEarned: boolean,
  answers: readonly number[],
): number[] => {
  const points = [...(isEarned ? EARNED_POINTS : MISSED_POINTS)];

  for (const [index, answer] of answers.entries())
    points[index % points.length] = SAMPLE_ANSWERS[answer].points;

  return points;
};
