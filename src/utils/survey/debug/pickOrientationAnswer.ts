import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";
import { toWeight } from "@/utils/running-state/scores/toWeight";

const getPoints = (answer: SurveyPossibleAnswer, orientationId: string) =>
  answer.orientationIds.includes(orientationId) ? toWeight(answer.weight) : 0;

const getOtherPoints = (answer: SurveyPossibleAnswer, orientationId: string) =>
  answer.orientationIds.filter((id) => id !== orientationId).length *
  toWeight(answer.weight);

// The answer an orientation would give: the one that gives it the most
// points. Of answers that give it as much, the one that gives every other
// orientation the least wins, then the first in the API's order - so a
// question that does not feed the orientation gets its most neutral answer.
export const pickOrientationAnswer = (
  question: Pick<SurveyQuestion, "possibleAnswers">,
  orientationId: string,
): string | undefined =>
  question.possibleAnswers.reduce<SurveyPossibleAnswer | undefined>(
    (best, answer) => {
      if (!best) return answer;

      const points = getPoints(answer, orientationId);
      const bestPoints = getPoints(best, orientationId);

      if (points !== bestPoints) return points > bestPoints ? answer : best;

      return getOtherPoints(answer, orientationId) <
        getOtherPoints(best, orientationId)
        ? answer
        : best;
    },
    undefined,
  )?.id;
