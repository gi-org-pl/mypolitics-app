import type { DebugResult } from "@/types/debug";
import type { Survey, SurveySession } from "@/types/survey";
import { resolveResult } from "@/utils/result-modules/resolveResult";
import { getRunningAxes } from "@/utils/running-state/axes/getRunningAxes";
import { getDoneQuestions } from "@/utils/running-state/progress/getDoneQuestions";
import { getRunningScores } from "@/utils/running-state/scores/getRunningScores";
import { buildResultInput } from "@/utils/survey/result/buildResultInput";

import { getOrientationRanking } from "./getOrientationRanking";

// What the answers of a session add up to now, computed the way the mock of
// whole quizzes calculates a result (`calculateMockResult`): the running
// scores of the hand-in the session would send - its answers, and the
// categories only once they are confirmed - resolved by the result screen's
// own `resolveResult`. A quiz the API scores is scored by the API; this is
// the front end's estimate of it.
export const getDebugResult = (
  survey: Survey,
  session: SurveySession,
): DebugResult => {
  const input = buildResultInput(survey, session);
  const doneQuestions = getDoneQuestions(survey, input.answers);
  const scores = getRunningScores(
    survey,
    doneQuestions,
    input.prioritizedCategories,
  );
  const gender = input.demographics?.gender;

  return {
    input,
    resolved: resolveResult(
      survey,
      {
        scores,
        answers: input.answers,
        prioritizedCategoryIds: input.prioritizedCategories,
      },
      gender,
    ),
    ranking: getOrientationRanking(survey, scores, gender),
    axes: getRunningAxes(survey, doneQuestions, scores),
  };
};
