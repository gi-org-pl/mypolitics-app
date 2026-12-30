import { i18n } from "@lingui/core";
import type { AxiosInstance } from "axios";

import { NEW_QUIZ_OWNER_REASON } from "@/constants/draft-store";
import { getSurveyReview } from "@/services/admin/client/getSurveyReview";
import { setSurveyOwner } from "@/services/admin/client/setSurveyOwner";
import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";

import { OwnershipError } from "./OwnershipError";

// Who sends: the account, whether its session acts as an admin, and whether
// an admin's new survey is the admin's own. It is not when it replaces a copy
// another account keeps.
export interface Sender {
  accountId: string;
  isAdmin: boolean;
  isAuthor: boolean;
}

// Checks that a survey the editor has just made is a draft the sender can
// keep writing before anything more is written to it, and that the sender is
// its owner. A creator's new survey is their own draft, found on the
// account's list. The API gives an admin session's new survey no owner, so it
// is read by its id (GET /v1/survey/:id/review) and given to the admin: only
// then does the account's list show it on every device. An owner that is
// there already stays. An account the API lets own no survey sends without an
// owner; any other failure rejects, and the next write claims the same
// survey. The check stops a send should the API ever make a survey that is
// not such a draft.
export const claimSenderDraft = async (
  http: AxiosInstance,
  surveyId: string,
  language: string,
  sender: Sender,
): Promise<void> => {
  if (!sender.isAdmin) {
    const owned = await listOwnedQuizzes(http, language);
    const survey = owned?.find(({ id }) => id === surveyId);

    if (survey?.status !== "DRAFT") throw new OwnershipError(surveyId);

    return;
  }

  const review = await getSurveyReview(http, surveyId);

  if (review.kind === "failed")
    throw new Error("The new survey could not be read");

  if (review.kind !== "read" || review.item.status !== "DRAFT")
    throw new OwnershipError(surveyId);

  const owner = review.item.ownerAccountId;

  if (owner === sender.accountId) return;
  if (owner !== undefined) throw new OwnershipError(surveyId);
  if (!sender.isAuthor) return;

  const assigned = await setSurveyOwner(
    http,
    surveyId,
    sender.accountId,
    i18n._(NEW_QUIZ_OWNER_REASON),
  );

  // A refused account comes with no field; a refused request names its fields.
  const mayNotOwn = assigned.kind === "invalid" && assigned.fields.length === 0;

  if (assigned.kind !== "assigned" && !mayNotOwn)
    throw new Error("The new survey did not get its owner");
};
