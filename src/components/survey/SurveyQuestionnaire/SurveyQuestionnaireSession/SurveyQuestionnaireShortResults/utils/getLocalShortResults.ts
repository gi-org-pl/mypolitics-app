import type { ShortResults } from "@/types/short-results";
import type { Survey, SurveySession } from "@/types/survey";
import { getShortResults } from "@/utils/short-results/getShortResults";
import { getLocalResult } from "@/utils/survey/result/getLocalResult";

// The card of a run that is not handed in, calculated from its answers.
export const getLocalShortResults = (
  survey: Survey,
  session: SurveySession,
): ShortResults => getShortResults(getLocalResult(survey, session).resolved);
