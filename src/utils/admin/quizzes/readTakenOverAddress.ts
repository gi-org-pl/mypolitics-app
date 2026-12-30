import type { AxiosInstance } from "axios";

import { getSurveyReview } from "@/services/admin/client/getSurveyReview";
import type { TakenOverAddress } from "@/types/admin";

// The address publishing gives to a new version: the API moves the slugs of
// the previous version to it. A previous version that could not be read
// counts as having one, so a failed reading never blocks publishing.
export const readTakenOverAddress = async (
  http: AxiosInstance,
  previousVersionId: string | undefined,
  signal?: AbortSignal,
): Promise<TakenOverAddress | undefined> => {
  if (!previousVersionId) return undefined;

  const previous = await getSurveyReview(http, previousVersionId, signal);

  if (previous.kind !== "read") return { slugs: [] };

  const { slugs } = previous.item;

  return slugs.length > 0 ? { slugs } : undefined;
};
