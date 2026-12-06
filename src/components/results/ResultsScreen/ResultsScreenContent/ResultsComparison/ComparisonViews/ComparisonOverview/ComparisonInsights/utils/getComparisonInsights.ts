import {
  type ComparisonInsights,
  ComparisonMode,
  type InsightQuestion,
} from "@/types/comparison";
import type { Survey, SurveyResult } from "@/types/survey";
import { getChosenAnswer } from "@/utils/comparison/answers/getChosenAnswer";
import { getOrientationAnswers } from "@/utils/comparison/answers/getOrientationAnswers";
import { getOfferedOrientations } from "@/utils/comparison/getOfferedOrientations";
import { pickInsights } from "@/utils/comparison/insights/pickInsights";
import { toInsightOrientations } from "@/utils/comparison/insights/toInsightOrientations";
import { toInsightQuestion } from "@/utils/comparison/insights/toInsightQuestion";
import { getOrientationResult } from "@/utils/comparison/orientation/getOrientationResult";

import type { ComparingState } from "../../../../ResultsComparison.types";

// Where the people of a comparison agree most and differ most: the taker
// first, then every friend, or the orientation. An orientation is placed by
// its own answers, and only when it answered enough of the quiz; below that
// the cards have questions only.
export const getComparisonInsights = (
  survey: Survey,
  result: SurveyResult,
  { other, friends }: Pick<ComparingState, "other" | "friends">,
): ComparisonInsights => {
  const isOrientation = other.mode === ComparisonMode.Orientation;
  const scores = isOrientation
    ? [
        result.scores,
        getOrientationResult(survey, other.orientation.id)?.scores,
      ]
    : [result.scores, ...friends.map(({ result: friend }) => friend.scores)];
  const questions = survey.questions.flatMap((question): InsightQuestion[] => {
    const taker = getChosenAnswer(question, result.answers);
    const others =
      other.mode === ComparisonMode.Orientation
        ? [getOrientationAnswers(question, other)]
        : friends.map(({ result: friend }) => {
            const answer = getChosenAnswer(question, friend.answers);

            return answer ? [answer] : [];
          });
    const insight = toInsightQuestion(question, [
      taker ? [taker] : [],
      ...others,
    ]);

    return insight ? [insight] : [];
  });

  return pickInsights(
    toInsightOrientations(getOfferedOrientations(survey), scores),
    questions,
  );
};
