import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { reviewQueuePageSchema } from "@/services/admin/schemas/reviewQueue";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { ReviewQueueOutcome, ReviewQueueQuery } from "@/types/admin";

// A page of the review queue, oldest first (GET /v1/survey/review-queue,
// ADMIN or REVIEWER): the quizzes in the statuses asked for - without them,
// those that wait for a review - narrowed by type, tags and a search in the title, with titles in
// the language asked for. The statuses and the tags go as comma lists;
// parts of the query that are empty are not sent.
export const listReviewQueue = async (
  http: AxiosInstance,
  { statuses, type, tags, search, language, page, pageSize }: ReviewQueueQuery,
  signal?: AbortSignal,
): Promise<ReviewQueueOutcome> => {
  const params = Object.fromEntries(
    Object.entries({
      status: statuses?.join(","),
      type,
      tags: tags?.join(","),
      search: search?.trim(),
      lang: language,
      page,
      pageSize,
    }).filter(([, value]) => value !== undefined && value !== ""),
  );
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(ADMIN_ENDPOINTS.reviewQueue, {
      params,
      signal,
    }));
  } catch (error) {
    return toAdminFailure(error);
  }

  const parsed = reviewQueuePageSchema.safeParse(data);

  return parsed.success
    ? { kind: "listed", page: parsed.data }
    : { kind: "failed" };
};
