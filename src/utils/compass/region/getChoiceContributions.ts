import type { DoneQuestion } from "@/types/checkpoint";
import type { QuestionContribution } from "@/types/compass";
import type { Survey } from "@/types/survey";
import { getCompassAxes } from "@/utils/running-state/compass/getCompassAxes";
import { getOrientationIds } from "@/utils/running-state/orientations/getOrientationIds";
import { getQuestionMultiplier } from "@/utils/running-state/scores/getQuestionMultiplier";
import { getQuestionScores } from "@/utils/running-state/scores/getQuestionScores";
import { getSideTotal } from "@/utils/running-state/scores/getSideTotal";

// What each done question gives the four sides of the quiz's compass with
// each of its choices - every possible answer and the skip - with the
// arithmetic of `getRunningCompass` (the quiz's `mp-qu-2025-1.0.1`, the
// multiplier of a prioritised category included), and which answer the taker
// chose. One entry per done question, in their order; a question that feeds
// neither axis has none (`undefined`). Null for a quiz without a compass.
export const getChoiceContributions = (
  survey: Pick<Survey, "orientations" | "categories" | "axes">,
  doneQuestions: readonly DoneQuestion[],
  prioritizedCategoryIds: readonly string[],
): (QuestionContribution | undefined)[] | null => {
  const axes = getCompassAxes(survey);

  if (!axes) return null;

  const orientationIds = getOrientationIds(survey);
  const sides = [
    axes.horizontal.negativeOrientationIds,
    axes.horizontal.positiveOrientationIds,
    axes.vertical.negativeOrientationIds,
    axes.vertical.positiveOrientationIds,
  ];

  return doneQuestions.map(({ question, answer }) => {
    const multiplier = getQuestionMultiplier(
      question,
      survey.categories,
      prioritizedCategoryIds,
    );
    const toSides = (choice?: DoneQuestion["answer"]) => {
      const scores = getQuestionScores(
        { question, answer: choice },
        multiplier,
        orientationIds,
      );

      return sides.map((side) => getSideTotal(scores, side));
    };
    const skipped = toSides();

    if (skipped.every(({ maximum }) => maximum === 0)) return undefined;

    const chosen = answer
      ? question.possibleAnswers.findIndex(({ id }) => id === answer.id)
      : -1;

    return {
      answers: question.possibleAnswers.map((possibleAnswer) =>
        toSides(possibleAnswer),
      ),
      skipped,
      chosen: chosen >= 0 ? chosen : null,
    };
  });
};
