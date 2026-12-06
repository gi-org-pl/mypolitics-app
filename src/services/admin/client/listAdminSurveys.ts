import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { adminSurveyListResponseSchema } from "@/services/admin/schemas/adminSurvey";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { AdminSurveysOutcome } from "@/types/admin";

// Every quiz with its review status (GET /v1/survey/all, ADMIN). The API
// filters nothing and pages nothing: the panel filters what it gets.
export const listAdminSurveys = async (
  http: AxiosInstance,
  signal?: AbortSignal,
): Promise<AdminSurveysOutcome> => {
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(ADMIN_ENDPOINTS.surveys, { signal }));
  } catch (error) {
    return toAdminFailure(error);
  }

  const surveys = adminSurveyListResponseSchema.safeParse(data);

  return surveys.success
    ? { kind: "listed", surveys: surveys.data }
    : { kind: "failed" };
};
