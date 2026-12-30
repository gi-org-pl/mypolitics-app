import { useCallback, useEffect, useState } from "react";

import {
  ADMIN_QUIZ_SEARCH_DELAY_MS,
  REVIEW_QUEUE_PAGE_SIZE,
} from "@/constants/admin";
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

// The page of the review queue the filter, the topic, the search and the
// page of the list ask for - the topic as ?tags=, the search as ?search= -
// with titles in the language of the page, read again when one of them
// changes and on a retry. The search is asked for once the typing pauses.
// While another page or search of the same filter and topic is read, the
// last page read stays, marked as updating; with nothing of them listed yet
// (the first reading, another filter or topic, or a failure) the outcome is
// undefined, so a listed outcome is always one of the filter and topic
// asked for. A reading that is left is cancelled and its answer ignored.
export const useReviewQueue = (
  {
    filter,
    tag,
    search,
    page,
  }: Pick<AdminQuizFilters, "filter" | "tag" | "search" | "page">,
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
  const typed = search.trim();
  const [asked, setAsked] = useState(typed);
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<{
    key: string;
    scope: string;
    outcome: ReviewQueueOutcome;
  }>();
  const scope = JSON.stringify([filter, tag]);
  const key = JSON.stringify([filter, tag, asked, page, language, attempt]);
  const isTyping = typed !== asked;

  useEffect(() => {
    if (!isTyping) return;

    const timer = setTimeout(() => setAsked(typed), ADMIN_QUIZ_SEARCH_DELAY_MS);

    return () => clearTimeout(timer);
  }, [isTyping, typed]);

  useEffect(() => {
    if (isTyping) return;

    const controller = new AbortController();

    load(
      {
        statuses: toAdminQuizStatuses(filter),
        tags: tag && [tag],
        search: asked,
        language,
        page,
        pageSize: REVIEW_QUEUE_PAGE_SIZE,
      },
      controller.signal,
    ).then((outcome) => {
      if (!controller.signal.aborted) setRead({ key, scope, outcome });
    });

    return () => controller.abort();
  }, [load, key, scope, filter, tag, asked, isTyping, page, language]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  if (read?.key === key && !isTyping)
    return { outcome: read.outcome, isUpdating: false, retry };

  return read?.outcome.kind === "listed" && read.scope === scope
    ? { outcome: read.outcome, isUpdating: true, retry }
    : { outcome: undefined, isUpdating: false, retry };
};
