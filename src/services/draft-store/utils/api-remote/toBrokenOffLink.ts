import type { AxiosInstance } from "axios";

import { isNotFound } from "@/services/api/utils/error/isNotFound";
import { toApiFailure } from "@/services/api/utils/error/toApiFailure";
import { readCopyState } from "@/services/draft-store/utils/account-sync/readCopyState";
import type { PublicationLink, SurveyPayload } from "@/types/survey-publish";

// The link of a copy after a write of `attempt` to it broke off. The copy is
// read at once and remembered as this browser left it, so a later change of
// another device can be told from it. A copy that cannot be read keeps what
// was last known of it. One that is gone from the API has nothing to go on
// from, so the next write makes a new survey. Never rejects.
export const toBrokenOffLink = async (
  http: AxiosInstance,
  link: PublicationLink,
  attempt: SurveyPayload,
): Promise<PublicationLink> => {
  try {
    const { fingerprint } = await readCopyState(http, link.surveyId);

    return { ...link, attempt, fingerprint };
  } catch (error) {
    return isNotFound(toApiFailure(error))
      ? { ...link, sent: null }
      : { ...link, attempt };
  }
};
