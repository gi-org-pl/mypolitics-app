import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { readReviewQueueItem } from "@/services/admin/schemas/reviewQueue";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { SurveyReviewOutcome } from "@/types/admin";

// The review state of one quiz in any status, with the session cookie
// (GET /v1/survey/:id/review, ADMIN or REVIEWER): the fields of a review
// queue item - its status, the last note of a reviewer and its tags. An
// unknown quiz is not found.
export const getSurveyReview = async (
  http: AxiosInstance,
  surveyId: string,
  signal?: AbortSignal,
): Promise<SurveyReviewOutcome> => {
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(
      ADMIN_ENDPOINTS.surveyReview(surveyId),
      {
        signal,
      },
    ));
  } catch (error) {
    return toAdminFailure(error);
  }

  const item = readReviewQueueItem(data);

  return item ? { kind: "read", item } : { kind: "failed" };
};
