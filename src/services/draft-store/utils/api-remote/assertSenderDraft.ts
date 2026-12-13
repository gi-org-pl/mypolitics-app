import type { AxiosInstance } from "axios";

import { getSurveyReview } from "@/services/admin/client/getSurveyReview";
import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";

import { OwnershipError } from "./OwnershipError";

// Who sends: the account, and whether its session acts as an admin.
export interface Sender {
  accountId: string;
  isAdmin: boolean;
}

// Checks that a survey the editor has just made is a draft the sender can
// keep writing before anything more is written to it. A creator's new
// survey is their own draft, found on the account's list. An admin
// session's new survey has no owner - the API gives it none - so it is read
// by its id (GET /v1/survey/:id/review): a draft with no owner, or with the
// admin as its owner. The check stops a send should the API ever make a
// survey that is not such a draft.
export const assertSenderDraft = async (
  http: AxiosInstance,
  surveyId: string,
  language: string,
  sender: Sender,
): Promise<void> => {
  if (sender.isAdmin) {
    const review = await getSurveyReview(http, surveyId);

    if (review.kind === "failed")
      throw new Error("The new survey could not be read");

    const isSenderDraft =
      review.kind === "read" &&
      review.item.status === "DRAFT" &&
      (review.item.ownerAccountId ?? sender.accountId) === sender.accountId;

    if (!isSenderDraft) throw new OwnershipError(surveyId);

    return;
  }

  const owned = await listOwnedQuizzes(http, language);
  const survey = owned?.find(({ id }) => id === surveyId);

  if (survey?.status !== "DRAFT") throw new OwnershipError(surveyId);
};
