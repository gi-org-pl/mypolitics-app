import type { AxiosInstance } from "axios";

import { getAdminSurvey } from "@/services/admin/client/getAdminSurvey";
import { findReviewQueueItem } from "@/services/admin/utils/findReviewQueueItem";
import type { AdminQuizState } from "@/types/admin";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";

// A quiz for its review: its status, the last note of a reviewer and its
// tags from the review queue (the quiz itself does not carry them), and its content, read
// at the same time. A quiz the queue does not have is not found; any other
// failure is a failure, which names the refusal when the API refused the
// panel.
export const readAdminQuiz = async (
  http: AxiosInstance,
  surveyId: string,
  language: string,
  signal?: AbortSignal,
): Promise<Exclude<AdminQuizState, { kind: "loading" }>> => {
  const [queued, quiz] = await Promise.all([
    findReviewQueueItem(http, surveyId, signal),
    getAdminSurvey(http, surveyId, language, signal),
  ]);

  if (quiz.kind === "not-found" || queued.kind === "missing")
    return { kind: "not-found" };
  if (queued.kind !== "found" || quiz.kind !== "read")
    return {
      kind: "failed",
      refusal: toAdminRefusal(queued.kind) ?? toAdminRefusal(quiz.kind),
    };

  return {
    kind: "ready",
    details: quiz.details,
    status: queued.item.status,
    reviewNote: queued.item.reviewNote,
    tags: queued.item.tags,
  };
};
