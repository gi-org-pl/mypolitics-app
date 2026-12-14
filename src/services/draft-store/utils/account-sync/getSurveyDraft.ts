import { apiClient } from "@/services/api/client/apiClient";
import { getResultSections } from "@/services/api/client/getResultSections";
import { isNotFound } from "@/services/api/utils/error/isNotFound";
import { toApiFailure } from "@/services/api/utils/error/toApiFailure";
import { toRequestConfig } from "@/services/api/utils/request/toRequestConfig";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import type { ApiRequestOptions } from "@/types/api";
import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";

// A survey of the account read for the editor, by its id, in one of its
// languages: also a draft that is still being written - without questions,
// or with a question that has no answers yet. Its result sections are part
// of it: a reading without them fails, rather than giving a draft that has
// lost its modules.
export const getSurveyDraft = async (
  surveyId: string,
  language: string,
  options?: ApiRequestOptions,
): Promise<SurveyLoadResult> => {
  const config = toRequestConfig(options);

  try {
    const [{ data }, sections] = await Promise.all([
      apiClient.get<unknown>(`/v1/survey/${encodeURIComponent(surveyId)}`, {
        ...config,
        params: { lang: language },
      }),
      getResultSections(surveyId, language, options),
    ]);

    if (sections === undefined) return { status: SurveyLoadStatus.Failed };

    return readSurvey(data, sections, surveyId, language, { isDraft: true });
  } catch (error) {
    return isNotFound(toApiFailure(error))
      ? { status: SurveyLoadStatus.NotFound }
      : { status: SurveyLoadStatus.Failed };
  }
};
