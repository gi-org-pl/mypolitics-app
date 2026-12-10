import { useCallback, useEffect, useState } from "react";

import { ADMIN_QUIZ_PAGE_SIZE } from "@/constants/admin";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { listReviewQueue } from "@/services/admin/client/listReviewQueue";
import type {
  AdminQuizFilters,
  ReviewQueueOutcome,
  ReviewQueueQuery,
} from "@/types/admin";

import { toAdminQuizStatuses } from "./toAdminQuizStatuses";

const readQueue = (query: ReviewQueueQuery, signal: AbortSignal) =>
  listReviewQueue(getAdminHttpClient(), query, signal);

// The page of the review queue the filter, the topic and the page of the
// list ask for - the topic as ?tags= - with titles in the language of the
// page, read again when one of them changes and on a retry. While another
// page of the same filter and topic is read, the last page read stays,
// marked as updating; with nothing of them listed yet (the first reading,
// another filter or topic, or a failure) the outcome is undefined, so a
// listed outcome is always one of the filter and topic asked for. A reading
// that is left is cancelled and its answer ignored.
export const useReviewQueue = (
  { filter, tag, page }: Pick<AdminQuizFilters, "filter" | "tag" | "page">,
  language: string,
  load: (
    query: ReviewQueueQuery,
    signal: AbortSignal,
  ) => Promise<ReviewQueueOutcome> = readQueue,
): {
  outcome?: ReviewQueueOutcome;
  isUpdating: boolean;
  retry: () => void;
} => {
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<{
    key: string;
    scope: string;
    outcome: ReviewQueueOutcome;
  }>();
  const scope = JSON.stringify([filter, tag]);
  const key = JSON.stringify([filter, tag, page, language, attempt]);

  useEffect(() => {
    const controller = new AbortController();

    load(
      {
        statuses: toAdminQuizStatuses(filter),
        tags: tag && [tag],
        language,
        page,
        pageSize: ADMIN_QUIZ_PAGE_SIZE,
      },
      controller.signal,
    ).then((outcome) => {
      if (!controller.signal.aborted) setRead({ key, scope, outcome });
    });

    return () => controller.abort();
  }, [load, key, scope, filter, tag, page, language]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  if (read?.key === key)
    return { outcome: read.outcome, isUpdating: false, retry };

  return read?.outcome.kind === "listed" && read.scope === scope
    ? { outcome: read.outcome, isUpdating: true, retry }
    : { outcome: undefined, isUpdating: false, retry };
};
