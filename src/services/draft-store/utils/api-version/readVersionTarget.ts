import type { AxiosInstance } from "axios";

import { getSurveyReview } from "@/services/admin/client/getSurveyReview";
import type { Account } from "@/types/auth";
import type { VersionTarget } from "@/types/draft-store";
import { hasAdminSession } from "@/utils/auth/hasAdminSession";

// Whether an admin session can replace a published quiz with a new version
// (GET /v1/survey/:id/review): the quiz is published, and it has no owner -
// the admin becomes it - or the admin owns it already. Only its owner may
// start a new version (`assertCanStartNewVersion` in the API), so a quiz of
// another account is not one. A reviewer's session publishes the version at
// once. Nothing for any other session, quiz or answer.
export const readVersionTarget = async (
  http: AxiosInstance,
  account: Pick<Account, "id" | "roles" | "signedInWith">,
  surveyId: string,
): Promise<VersionTarget | undefined> => {
  if (!hasAdminSession(account)) return undefined;

  const review = await getSurveyReview(http, surveyId);

  if (review.kind !== "read" || review.item.status !== "PUBLISHED")
    return undefined;

  const owner = review.item.ownerAccountId;

  if (owner !== undefined && owner !== account.id) return undefined;

  return {
    surveyId,
    needsOwner: owner === undefined,
    publishes: account.roles.includes("REVIEWER"),
  };
};
