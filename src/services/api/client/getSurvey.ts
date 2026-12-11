import { isNotFound } from "@/services/api/utils/error/isNotFound";
import { isRefusal } from "@/services/api/utils/error/isRefusal";
import { toApiFailure } from "@/services/api/utils/error/toApiFailure";
import { toRequestConfig } from "@/services/api/utils/request/toRequestConfig";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { readSurveyId } from "@/services/api/utils/survey/readSurveyId";
import type { ApiRequestOptions } from "@/types/api";
import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";
import { isQuizAddress } from "@/utils/quiz-slugs/isQuizAddress";
import { isQuizIdShaped } from "@/utils/quiz-slugs/isQuizIdShaped";

import { apiClient } from "./apiClient";
import { getResultSections } from "./getResultSections";

// A quiz and its result modules, by the identifier of the quiz or by one of
// its slugs (the API finds only a published quiz by a slug), with the signal
// and the time limit of the caller. By an identifier the two requests go at
// the same time; by a slug the modules are asked for once the quiz has told
// its identifier, which is the identifier of the quiz read. A failed
// request for the modules costs the quiz nothing while the app holds a list
// of its own for it. When it holds none, the quiz would have no modules
// only because a request failed - and a quiz without modules is not
// available - so the reading failed, and the taker gets the error with its
// retry rather than a page that says the quiz does not exist. An address
// that can name no quiz (`isQuizAddress`) is not found without a request,
// so that it never reaches another endpoint of the API.
export const getSurvey = async (
  address: string,
  language: string,
  options?: ApiRequestOptions,
): Promise<SurveyLoadResult> => {
  if (!isQuizAddress(address)) return { status: SurveyLoadStatus.NotFound };

  const url = `/v1/survey/${encodeURIComponent(address)}`;
  const config = toRequestConfig(options);
  const isId = isQuizIdShaped(address);
  const earlySections = isId
    ? getResultSections(address, language, options)
    : undefined;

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

    const surveyId = isId ? address : readSurveyId(data);

    if (surveyId === undefined) return { status: SurveyLoadStatus.Failed };

    const sectionsReply = await (earlySections ??
      getResultSections(surveyId, language, options));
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
