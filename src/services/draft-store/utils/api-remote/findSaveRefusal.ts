import type { AxiosInstance } from "axios";

import { getSurveyReview } from "@/services/admin/client/getSurveyReview";
import type { RemoteError } from "@/types/survey-publish";

// Why an admin session's save may not go to a copy, read from the API before
// each one (GET /v1/survey/:id/review). The API lets an admin write to
// everybody's draft, so only this keeps a save out of a quiz that is not the
// admin's own. Nothing for the admin's own quiz, or for a copy that is gone:
// the write itself finds that.
export const findSaveRefusal = async (
  http: AxiosInstance,
  surveyId: string,
  accountId: string,
): Promise<RemoteError | undefined> => {
  const review = await getSurveyReview(http, surveyId);

  switch (review.kind) {
    case "read":
      return review.item.ownerAccountId === accountId ? undefined : "forbidden";
    case "not-found":
      return undefined;
    case "signed-out":
      return "signed-out";
    case "failed":
      return "unreachable";
    default:
      return "forbidden";
  }
};
