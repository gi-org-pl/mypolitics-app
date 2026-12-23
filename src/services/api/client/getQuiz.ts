import type { ApiRequestOptions } from "@/types/api";
import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";
import { getProjectId } from "@/utils/survey/getProjectId";
import { toPublishedQuizLoad } from "@/utils/survey/toPublishedQuizLoad";

import { getLatestSurvey } from "./getLatestSurvey";
import { getSurvey } from "./getSurvey";

// The quiz at an address of the app: the one the API finds by it, as a slug
// or an identifier, when it is published (`toPublishedQuizLoad`). TEMPORARY:
// while no published quiz in the API has the slug, a quiz the app knows the
// project of (`QUIZ_PROJECT_IDS`) is read through that project. A request that
// failed says nothing about the slug, so it is not a reason to look there.
export const getQuiz = async (
  address: string,
  language: string,
  options?: ApiRequestOptions,
): Promise<SurveyLoadResult> => {
  const result = toPublishedQuizLoad(
    await getSurvey(address, language, options),
  );
  const projectId = getProjectId(address);

  return result.status === SurveyLoadStatus.NotFound && projectId !== undefined
    ? getLatestSurvey(projectId, language, options)
    : result;
};
