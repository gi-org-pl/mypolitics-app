import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { adminSurveyDetailsSchema } from "@/services/admin/schemas/adminSurveyDetails";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import type { AdminSurveyDetailsOutcome } from "@/types/admin";
import { SurveyLoadStatus } from "@/types/survey";

// A quiz in any status, as a taker would meet it, with the session cookie
// (GET /v1/survey/:id?all=true&lang=): its questions, answers and axes in
// the language asked for, its description, whether it is listed and its
// slugs.
export const getAdminSurvey = async (
  http: AxiosInstance,
  surveyId: string,
  language: string,
  signal?: AbortSignal,
): Promise<AdminSurveyDetailsOutcome> => {
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(ADMIN_ENDPOINTS.survey(surveyId), {
      params: { all: true, lang: language },
      signal,
    }));
  } catch (error) {
    return toAdminFailure(error);
  }

  const result = readSurvey(data, undefined, surveyId, language);

  if (result.status === SurveyLoadStatus.NotFound) return { kind: "not-found" };
  if (result.status !== SurveyLoadStatus.Ready) return { kind: "failed" };

  const { description, isPublic, slugs } = adminSurveyDetailsSchema.parse(data);

  return {
    kind: "read",
    details: {
      survey: result.survey,
      description,
      isPublic,
      slugs,
    },
  };
};
