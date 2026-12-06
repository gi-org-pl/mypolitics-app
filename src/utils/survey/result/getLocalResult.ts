import type {
  LocalResult,
  Survey,
  SurveyResult,
  SurveySession,
} from "@/types/survey";
import { resolveResult } from "@/utils/result-modules/resolveResult";
import { getDoneQuestions } from "@/utils/running-state/progress/getDoneQuestions";
import { getRunningScores } from "@/utils/running-state/scores/getRunningScores";

import { buildResultInput } from "./buildResultInput";

// The result of a session calculated in the browser, for a run that hands
// nothing in (the editor's "Wypróbuj"): the hand-in the session would send -
// its answers so far, and the categories only once they are confirmed -
// scored by the arithmetic of the questionnaire and resolved by the result
// screen's own `resolveResult`, with the gender the taker declared. The
// result has the identifier of the session, as a stored one would, so the
// region of its compass is the one a stored result would get.
export const getLocalResult = (
  survey: Survey,
  session: SurveySession,
): LocalResult => {
  const input = buildResultInput(survey, session);
  const scores = getRunningScores(
    survey,
    getDoneQuestions(survey, input.answers),
    input.prioritizedCategories,
  );
  const result: SurveyResult = {
    id: session.id,
    surveyId: survey.id,
    isCalculated: true,
    scores: Object.fromEntries(
      Object.entries(scores).map(([id, { points, maximum }]) => [
        id,
        { points, maximum },
      ]),
    ),
    answers: input.answers,
    prioritizedCategoryIds: input.prioritizedCategories,
  };

  return {
    result,
    resolved: resolveResult(survey, result, input.demographics?.gender),
  };
};
