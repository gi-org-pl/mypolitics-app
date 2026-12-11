import { useEffect, useState } from "react";

import { WAITING_QUIZ_STATUS } from "@/constants/admin";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { listReviewQueue } from "@/services/admin/client/listReviewQueue";
import type { AdminQuizFilter, ReviewQueueOutcome } from "@/types/admin";
import type { QuizTag } from "@/types/quiz-tags";

const readWaitingCount = async (
  signal: AbortSignal,
): Promise<number | undefined> => {
  const outcome = await listReviewQueue(
    getAdminHttpClient(),
    { statuses: [WAITING_QUIZ_STATUS], pageSize: 1 },
    signal,
  );

  return outcome.kind === "listed" ? outcome.page.totalCount : undefined;
};

// How many quizzes wait for a review, for the count on their tab. While the
// list shows them, of any topic and any search, it is the total of the page
// listed, unless that page is still the last one read before a change;
// under any other filter, a topic or a search it is asked of the queue with
// the smallest page, once each time the list leaves them. In between, the last count known
// stays. Undefined while none is known: the tab then has no count. A count
// that could not be read is none - the list reports its own failures.
export const useWaitingQuizCount = (
  {
    filter,
    tag,
    search = "",
    outcome,
    isUpdating = false,
  }: {
    filter: AdminQuizFilter;
    tag?: QuizTag;
    search?: string;
    outcome?: ReviewQueueOutcome;
    isUpdating?: boolean; // the outcome is the last one read, not yet the asked
  },
  load: (signal: AbortSignal) => Promise<number | undefined> = readWaitingCount,
): number | undefined => {
  const isListed =
    filter === "in-review" && tag === undefined && !search.trim();
  const listedCount =
    isListed && !isUpdating && outcome?.kind === "listed"
      ? outcome.page.totalCount
      : undefined;
  const [count, setCount] = useState<number>();

  useEffect(() => {
    if (listedCount !== undefined) setCount(listedCount);
  }, [listedCount]);

  useEffect(() => {
    if (isListed) return;

    const controller = new AbortController();

    load(controller.signal).then((read) => {
      if (!controller.signal.aborted && read !== undefined) setCount(read);
    });

    return () => controller.abort();
  }, [isListed, load]);

  return listedCount ?? count;
};
