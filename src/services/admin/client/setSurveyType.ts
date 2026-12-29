import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { SurveyType, SurveyTypeOutcome } from "@/types/admin";

// Makes a quiz one of myPolitics or one of the community
// (PATCH /v1/survey/:id, the type for an admin only). The API edits only a
// draft and a quiz sent back for fixes: in any other status this is a
// conflict.
export const setSurveyType = async (
  http: AxiosInstance,
  surveyId: string,
  type: SurveyType,
): Promise<SurveyTypeOutcome> => {
  try {
    await http.patch(ADMIN_ENDPOINTS.survey(surveyId), { type });
  } catch (error) {
    return toAdminFailure(error);
  }

  return { kind: "saved" };
};
