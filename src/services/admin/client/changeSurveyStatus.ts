import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { surveyStatusChangeSchema } from "@/services/admin/schemas/surveyStatusChange";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type {
  SurveyReviewStatus,
  SurveyStatusChangeOutcome,
} from "@/types/admin";

// Moves a quiz to another review status with the reviewer's reason
// (PUT /v1/survey/:id/status): publish, send back for fixes, reject, remove.
// A move the current status does not allow is a conflict. The API refuses
// the moves of an account without the REVIEWER role with 403, the admin
// role alone included: that refusal is "reviewer-required".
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
    const failure = toAdminFailure(error);

    return failure.kind === "forbidden"
      ? { kind: "reviewer-required" }
      : failure;
  }

  const change = surveyStatusChangeSchema.safeParse(data);

  return change.success
    ? { kind: "changed", change: change.data }
    : { kind: "failed" };
};
