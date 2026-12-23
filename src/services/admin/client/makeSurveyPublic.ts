import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { SurveyPublicOutcome } from "@/types/admin";

// Puts a quiz on the API's public list once it is published
// (PATCH /v1/survey/:id with nothing but its visibility, ADMIN only). A quiz
// that is not public opens by its link and is in no list.
export const makeSurveyPublic = async (
  http: AxiosInstance,
  surveyId: string,
): Promise<SurveyPublicOutcome> => {
  try {
    await http.patch(ADMIN_ENDPOINTS.survey(surveyId), { isPublic: true });
  } catch (error) {
    return toAdminFailure(error);
  }

  return { kind: "public" };
};
