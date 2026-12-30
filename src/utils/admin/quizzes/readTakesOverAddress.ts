import type { AxiosInstance } from "axios";

import { getSurveyReview } from "@/services/admin/client/getSurveyReview";

// Whether publishing a new version gives it an address: the API moves the
// slugs of the previous version to it. A previous version that could not be
// read counts as having one, so a failed reading never blocks publishing.
export const readTakesOverAddress = async (
  http: AxiosInstance,
  previousVersionId: string | undefined,
  signal?: AbortSignal,
): Promise<boolean> => {
  if (!previousVersionId) return false;

  const previous = await getSurveyReview(http, previousVersionId, signal);

  return previous.kind !== "read" || previous.item.slugs.length > 0;
};
