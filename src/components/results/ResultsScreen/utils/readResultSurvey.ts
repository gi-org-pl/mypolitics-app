import { QUIZ_EXTRAS_TIMEOUT_MS } from "@/constants/api";
import { getLatestSurvey } from "@/services/api/client/getLatestSurvey";
import { getSurvey } from "@/services/api/client/getSurvey";
import {
  type Survey,
  SurveyLoadStatus,
  type SurveyResult,
} from "@/types/survey";
import { withTimeout } from "@/utils/async/withTimeout";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";
import { toPublishedQuizLoad } from "@/utils/survey/toPublishedQuizLoad";

// A version of a quiz that is no longer published, with the address of the
// one published now: the slugs moved there, and its own identifier opens
// nothing. When that one cannot be read in time, the survey is as it was.
const withCurrentAddress = async (
  survey: Survey,
  language: string,
  signal: AbortSignal,
): Promise<Survey> => {
  const isReplaced =
    toPublishedQuizLoad({ status: SurveyLoadStatus.Ready, survey }).status !==
    SurveyLoadStatus.Ready;

  if (!isReplaced || survey.projectId === undefined) return survey;

  const current = await withTimeout(
    getLatestSurvey(survey.projectId, language, { signal }),
    QUIZ_EXTRAS_TIMEOUT_MS,
    undefined,
  );
  const load = current && toPublishedQuizLoad(current);
  const address =
    load?.status === SurveyLoadStatus.Ready
      ? getQuizAddress(load.survey)
      : undefined;

  return address === undefined ? survey : { ...survey, slugs: [address] };
};

// The quiz a result belongs to: exactly the survey the result names, never
// the latest one of its project, so an old result keeps reading as it did.
// Only the address of the quiz is that of its current version.
// It answers with nothing when the result names no survey, or that survey
// cannot be read - it is gone, no longer public, or the read failed.
export const readResultSurvey = async (
  { surveyId }: SurveyResult,
  language: string,
  signal: AbortSignal,
): Promise<Survey | undefined> => {
  if (surveyId === undefined) return undefined;

  const load = await getSurvey(surveyId, language, { signal });

  return load.status === SurveyLoadStatus.Ready
    ? withCurrentAddress(load.survey, language, signal)
    : undefined;
};
