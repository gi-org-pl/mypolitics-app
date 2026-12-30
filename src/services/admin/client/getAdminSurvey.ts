import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { adminSurveyDetailsSchema } from "@/services/admin/schemas/adminSurveyDetails";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import { getResultSections } from "@/services/api/client/getResultSections";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import type { AdminSurveyDetailsOutcome } from "@/types/admin";
import { SurveyLoadStatus } from "@/types/survey";

// A quiz in any status, as a taker would meet it, with the session cookie
// (GET /v1/survey/:id?lang=): the quiz in the language asked for with its
// result modules, whether it is listed and its slugs. A quiz left without
// modules because they could not be read is a failure, as it is for a taker:
// it must not pass for a quiz without results.
export const getAdminSurvey = async (
  http: AxiosInstance,
  surveyId: string,
  language: string,
  signal?: AbortSignal,
): Promise<AdminSurveyDetailsOutcome> => {
  let data: unknown;
  let sections: unknown;

  try {
    [{ data }, sections] = await Promise.all([
      http.get<unknown>(ADMIN_ENDPOINTS.survey(surveyId), {
        params: { lang: language },
        signal,
      }),
      getResultSections(surveyId, language, { signal }),
    ]);
  } catch (error) {
    return toAdminFailure(error);
  }

  const result = readSurvey(data, sections, surveyId, language);

  if (result.status === SurveyLoadStatus.NotFound) return { kind: "not-found" };
  if (result.status !== SurveyLoadStatus.Ready) return { kind: "failed" };
  if (sections === undefined && result.survey.resultModules.length === 0)
    return { kind: "failed" };

  const { isPublic, slugs } = adminSurveyDetailsSchema.parse(data);

  return {
    kind: "read",
    details: {
      survey: result.survey,
      isPublic,
      slugs,
    },
  };
};
