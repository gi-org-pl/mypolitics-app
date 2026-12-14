import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { SurveyOwnerOutcome } from "@/types/admin";

// Gives a quiz to another account with the admin's reason
// (PUT /v1/survey/:id/owner), or, with no account (null), leaves it without
// an owner. The account must be active and verified: the API refuses any
// other (422).
export const setSurveyOwner = async (
  http: AxiosInstance,
  surveyId: string,
  accountId: string | null,
  reason: string,
): Promise<SurveyOwnerOutcome> => {
  try {
    await http.put(ADMIN_ENDPOINTS.surveyOwner(surveyId), {
      accountId,
      reason,
    });
  } catch (error) {
    return toAdminFailure(error);
  }

  return { kind: "assigned" };
};
