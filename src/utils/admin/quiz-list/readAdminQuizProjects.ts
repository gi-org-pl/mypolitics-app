import type { AxiosInstance } from "axios";

import {
  REVIEW_QUEUE_PAGE_SIZE,
  SURVEY_REVIEW_STATUSES,
} from "@/constants/admin";
import { listAdminQuizCards } from "@/services/admin/client/listAdminQuizCards";
import { listReviewQueue } from "@/services/admin/client/listReviewQueue";
import type { AdminQuizProjectsOutcome } from "@/types/admin-quizzes";

import { groupAdminQuizzes } from "./quiz-project/groupAdminQuizzes";
import { toAdminQuizEntry } from "./quiz-project/toAdminQuizEntry";

// Every quiz of the panel as projects: the whole review queue in every
// status, page by page, with the cards the API gives. The queue can neither
// order nor group its quizzes, so the list does it on all of them. Without a
// page of the queue there is no list.
export const readAdminQuizProjects = async (
  http: AxiosInstance,
  language: string,
  signal?: AbortSignal,
): Promise<AdminQuizProjectsOutcome> => {
  const readPage = (page: number) =>
    listReviewQueue(
      http,
      {
        statuses: [...SURVEY_REVIEW_STATUSES],
        language,
        page,
        pageSize: REVIEW_QUEUE_PAGE_SIZE,
      },
      signal,
    );
  const [first, cards] = await Promise.all([
    readPage(1),
    listAdminQuizCards(http, language, signal),
  ]);

  if (first.kind !== "listed") return first;

  const rest = await Promise.all(
    Array.from({ length: Math.max(first.page.totalPages - 1, 0) }, (_, index) =>
      readPage(index + 2),
    ),
  );
  const items = [...first.page.items];

  for (const outcome of rest) {
    if (outcome.kind !== "listed") return outcome;

    items.push(...outcome.page.items);
  }

  return {
    kind: "listed",
    projects: groupAdminQuizzes(
      items.map((item) => toAdminQuizEntry(item, cards.get(item.id))),
    ),
    hasCards: cards.size > 0,
  };
};
