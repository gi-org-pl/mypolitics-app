import { isNotFound } from "@/services/api/utils/error/isNotFound";
import { isRefusal } from "@/services/api/utils/error/isRefusal";
import { toApiFailure } from "@/services/api/utils/error/toApiFailure";
import { toRequestConfig } from "@/services/api/utils/request/toRequestConfig";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import type { ApiRequestOptions } from "@/types/api";
import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";

import { apiClient } from "./apiClient";
import { getResultSections } from "./getResultSections";

// A quiz and its result modules: two requests at the same time, with the
// signal and the time limit of the caller. A failed request for the modules
// costs the quiz nothing while the app holds a list of its own for it. When
// it holds none, the quiz would have no modules only because a request
// failed - and a quiz without modules is not available - so the reading
// failed, and the taker gets the error with its retry rather than a page
// that says the quiz does not exist.
export const getSurvey = async (
  surveyId: string,
  language: string,
  options?: ApiRequestOptions,
): Promise<SurveyLoadResult> => {
  const url = `/v1/survey/${encodeURIComponent(surveyId)}`;
  const config = toRequestConfig(options);
  const sections = getResultSections(surveyId, language, options);

  try {
    // The API refuses a language the quiz is not written in. Asked once more
    // without one, it sends the quiz in its default language. What the app
    // itself holds for the quiz is still read in the language asked for.
    const { data } = await apiClient
      .get<unknown>(url, { ...config, params: { lang: language } })
      .catch((error: unknown) =>
        isRefusal(toApiFailure(error))
          ? apiClient.get<unknown>(url, config)
          : Promise.reject(error),
      );

    const sectionsReply = await sections;
    const result = readSurvey(data, sectionsReply, surveyId, language);

    return sectionsReply === undefined &&
      result.status === SurveyLoadStatus.Ready &&
      result.survey.resultModules.length === 0
      ? { status: SurveyLoadStatus.Failed }
      : result;
  } catch (error) {
    return isNotFound(toApiFailure(error))
      ? { status: SurveyLoadStatus.NotFound }
      : { status: SurveyLoadStatus.Failed };
  }
};
