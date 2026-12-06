import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { surveyStatusChangeSchema } from "@/services/admin/schemas/surveyStatusChange";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type {
  SurveyReviewStatus,
  SurveyStatusChangeOutcome,
} from "@/types/admin";

// Moves a quiz to another review status with the admin's reason
// (PUT /v1/survey/:id/status): approve, send back with a note for the
// author, unpublish. A move the current status does not allow is a conflict.
export const changeSurveyStatus = async (
  http: AxiosInstance,
  surveyId: string,
  status: SurveyReviewStatus,
  reason: string,
): Promise<SurveyStatusChangeOutcome> => {
  let data: unknown;

  try {
    ({ data } = await http.put<unknown>(
      ADMIN_ENDPOINTS.surveyStatus(surveyId),
      { status, reason },
    ));
  } catch (error) {
    return toAdminFailure(error);
  }

  const change = surveyStatusChangeSchema.safeParse(data);

  return change.success
    ? { kind: "changed", change: change.data }
    : { kind: "failed" };
};
