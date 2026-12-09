import type { AxiosInstance } from "axios";

import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";

import { OwnershipError } from "./OwnershipError";

// Checks that a survey the editor has just made is a draft of the signed-in
// person before anything more is written to it. A creator's new survey is
// their own draft; an admin's would have no owner. The editor never sends
// as an admin, and this check stops a send should the API ever make a
// survey that is not the sender's own draft.
export const assertOwnedDraft = async (
  http: AxiosInstance,
  surveyId: string,
  language: string,
): Promise<void> => {
  const owned = await listOwnedQuizzes(http, language);
  const survey = owned?.find(({ id }) => id === surveyId);

  if (survey?.status !== "DRAFT") throw new OwnershipError(surveyId);
};
