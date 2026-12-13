import type { AxiosInstance } from "axios";

import { PUBLICATION_STATUSES_BY_API_STATUS } from "@/constants/draft-store";
import { getSurveyReview } from "@/services/admin/client/getSurveyReview";
import type { RemoteStatus } from "@/types/survey-publish";

// The statuses of the given copies as an admin session reads them, each by
// its id (GET /v1/survey/:id/review): a copy sent from an admin session has
// no owner, so no account's list has it. A copy the API does not have or
// does not show is left out, and its link keeps the status it knew.
// "signed-out" when the session ended; rejects when the API cannot be
// reached, so the links keep their statuses.
export const readReviewStatuses = async (
  http: AxiosInstance,
  surveyIds: string[],
): Promise<RemoteStatus[] | "signed-out"> => {
  const outcomes = await Promise.all(
    surveyIds.map((surveyId) => getSurveyReview(http, surveyId)),
  );

  if (outcomes.some(({ kind }) => kind === "signed-out")) return "signed-out";
  if (outcomes.some(({ kind }) => kind === "failed"))
    throw new Error("The statuses of the copies could not be read");

  return outcomes.flatMap((outcome) =>
    outcome.kind === "read"
      ? [
          {
            surveyId: outcome.item.id,
            status: PUBLICATION_STATUSES_BY_API_STATUS[outcome.item.status],
            isPublic: outcome.item.isPublic,
            reviewNote: outcome.item.reviewNote,
          },
        ]
      : [],
  );
};
