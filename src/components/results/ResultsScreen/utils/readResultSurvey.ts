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
// nothing. Its tags are joined by those of the published one, so a funding tag
// given to the quiz later counts for its older results too. When that one
// cannot be read in time, the survey is as it was.
const withPublishedVersion = async (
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

  if (load?.status !== SurveyLoadStatus.Ready) return survey;

  const tags = new Set([...(survey.tags ?? []), ...(load.survey.tags ?? [])]);

  return {
    ...survey,
    address: getQuizAddress(load.survey),
    tags: [...tags],
  };
};

// The quiz a result belongs to: exactly the survey the result names, never
// the latest one of its project, so an old result keeps reading as it did.
// Only its address and its tags follow the current version of the quiz.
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
    ? withPublishedVersion(load.survey, language, signal)
    : undefined;
};
