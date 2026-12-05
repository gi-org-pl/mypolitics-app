import { isRefusal } from "@/services/api/utils/error/isRefusal";
import { toApiFailure } from "@/services/api/utils/error/toApiFailure";
import { toRequestConfig } from "@/services/api/utils/request/toRequestConfig";
import type { ApiRequestOptions } from "@/types/api";

import { apiClient } from "./apiClient";

// The result modules of a survey as the API sends them - it calls them result
// sections - read from their own endpoint: the survey reply holds none. The
// reply is handed on as it came, to be read record by record. The API refuses
// a language the survey is not written in; asked once more without one, it
// sends the sections in the survey's default language. A request that fails
// for any other reason answers with nothing (`undefined`, which a reply never
// is): the quiz is then read with the app's own list of modules for it, and
// `getSurvey` reports a failed reading when there is no such list.
export const getResultSections = async (
  surveyId: string,
  language: string,
  options?: ApiRequestOptions,
): Promise<unknown> => {
  const url = `/v1/survey/${encodeURIComponent(surveyId)}/result-sections`;
  const config = toRequestConfig(options);

  try {
    const { data } = await apiClient
      .get<unknown>(url, { ...config, params: { lang: language } })
      .catch((error: unknown) =>
        isRefusal(toApiFailure(error))
          ? apiClient.get<unknown>(url, config)
          : Promise.reject(error),
      );

    return data;
  } catch {
    return undefined;
  }
};
