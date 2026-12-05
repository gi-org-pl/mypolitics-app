import type { DoneQuestion, ScoreTotal } from "@/types/checkpoint";
import type { ContributionStep } from "@/types/results";
import type { Survey } from "@/types/survey";
import { getCompassAxes } from "@/utils/running-state/compass/getCompassAxes";
import { getOrientationIds } from "@/utils/running-state/orientations/getOrientationIds";
import { getQuestionMultiplier } from "@/utils/running-state/scores/getQuestionMultiplier";
import { getQuestionScores } from "@/utils/running-state/scores/getQuestionScores";
import { getSideTotal } from "@/utils/running-state/scores/getSideTotal";

// The share of an axis side's points in its maximum over the whole quiz; 0
// for a side that no question feeds.
const share = (points: number, maximum: number): number =>
  maximum > 0 ? points / maximum : 0;

// How the answers built the position, question by question: after each done
// question, each axis is the points its end side gathered so far over that
// side's maximum over the whole quiz, minus the same for its start side.
// Measured against the final maximums, the path starts at the centre, never
// jumps when an axis gets its first question, and ends exactly at the
// result's position (the formula of `getNolanPosition`). The arithmetic is
// that of `getRunningCompass` (the quiz's `mp-qu-2025-1.0.1`, the multiplier
// of a prioritised category included); a skip adds to the maximums and moves
// nothing. The first step is the start; then one step per done question, in
// their order. Null for a quiz without a compass.
export const getContributionPath = (
  survey: Pick<Survey, "orientations" | "categories" | "axes">,
  doneQuestions: readonly DoneQuestion[],
  prioritizedCategoryIds: readonly string[],
): ContributionStep[] | null => {
  const axes = getCompassAxes(survey);

  if (!axes) return null;

  const orientationIds = getOrientationIds(survey);
  const sides = [
    axes.horizontal.negativeOrientationIds,
    axes.horizontal.positiveOrientationIds,
    axes.vertical.negativeOrientationIds,
    axes.vertical.positiveOrientationIds,
  ];
  const added: ScoreTotal[][] = doneQuestions.map((doneQuestion) => {
    const scores = getQuestionScores(
      doneQuestion,
      getQuestionMultiplier(
        doneQuestion.question,
        survey.categories,
        prioritizedCategoryIds,
      ),
      orientationIds,
    );

    return sides.map((side) => getSideTotal(scores, side));
  });
  const maximums = sides.map((_, side) =>
    added.reduce((sum, totals) => sum + totals[side].maximum, 0),
  );
  const toMove = (totals: readonly ScoreTotal[]) => ({
    x:
      share(totals[1].points, maximums[1]) -
      share(totals[0].points, maximums[0]),
    y:
      share(totals[3].points, maximums[3]) -
      share(totals[2].points, maximums[2]),
  });

  const steps: ContributionStep[] = [
    {
      x: 0,
      y: 0,
      questionNumber: 0,
      feedsCompass: false,
      move: { x: 0, y: 0 },
    },
  ];

  doneQuestions.forEach(({ question, answer }, index) => {
    const before = steps[steps.length - 1];
    const move = toMove(added[index]);

    steps.push({
      x: before.x + move.x,
      y: before.y + move.y,
      questionNumber: index + 1,
      questionId: question.id,
      answerId: answer?.id,
      categoryId: question.categoryId,
      feedsCompass: added[index].some(({ maximum }) => maximum > 0),
      move,
    });
  });

  return steps;
};
