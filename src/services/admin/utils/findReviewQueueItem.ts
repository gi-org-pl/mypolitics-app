import type { AxiosInstance } from "axios";

import { ADMIN_QUIZ_PAGE_SIZE, REVIEW_QUEUE_LOOKUP } from "@/constants/admin";
import { listReviewQueue } from "@/services/admin/client/listReviewQueue";
import type { ReviewQueueLookup, SurveyReviewStatus } from "@/types/admin";

const findOnPage = async (
  http: AxiosInstance,
  surveyId: string,
  statuses: readonly SurveyReviewStatus[],
  page: number,
  signal?: AbortSignal,
): Promise<ReviewQueueLookup> => {
  const outcome = await listReviewQueue(
    http,
    { statuses, page, pageSize: ADMIN_QUIZ_PAGE_SIZE },
    signal,
  );

  if (outcome.kind !== "listed") return outcome;

  const item = outcome.page.items.find(({ id }) => id === surveyId);

  if (item) return { kind: "found", item };
  if (page >= outcome.page.totalPages) return { kind: "missing" };

  return findOnPage(http, surveyId, statuses, page + 1, signal);
};

// One quiz of the review queue, with its status: GET /v1/survey/:id does not
// carry the status, and the list of every quiz is for admins only. The
// statuses are searched in the order of REVIEW_QUEUE_LOOKUP, each a page at
// a time, oldest first, until the quiz turns up; a failure stops the search.
export const findReviewQueueItem = async (
  http: AxiosInstance,
  surveyId: string,
  signal?: AbortSignal,
  lookup: readonly (readonly SurveyReviewStatus[])[] = REVIEW_QUEUE_LOOKUP,
): Promise<ReviewQueueLookup> => {
  const [statuses, ...rest] = lookup;

  if (!statuses) return { kind: "missing" };

  const found = await findOnPage(http, surveyId, statuses, 1, signal);

  return found.kind === "missing"
    ? findReviewQueueItem(http, surveyId, signal, rest)
    : found;
};
