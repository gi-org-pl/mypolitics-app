import { isRefusal } from "@/services/api/utils/error/isRefusal";
import { toApiFailure } from "@/services/api/utils/error/toApiFailure";

import { apiClient } from "./apiClient";

// A quiz as the API sends it. The API refuses a language the quiz is not
// written in, so a refusal is asked once more without one. It rejects when
// the quiz cannot be read.
export const getSurveyReply = async (
  surveyId: string,
  language: string,
): Promise<unknown> => {
  const url = `/v1/survey/${encodeURIComponent(surveyId)}`;
  const { data } = await apiClient
    .get<unknown>(url, { params: { lang: language } })
    .catch((error: unknown) =>
      isRefusal(toApiFailure(error))
        ? apiClient.get<unknown>(url)
        : Promise.reject(error),
    );

  return data;
};
