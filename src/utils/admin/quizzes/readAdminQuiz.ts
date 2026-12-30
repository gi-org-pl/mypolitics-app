import type { AxiosInstance } from "axios";

import { getAdminSurvey } from "@/services/admin/client/getAdminSurvey";
import { getSurveyReview } from "@/services/admin/client/getSurveyReview";
import type { AdminQuizState } from "@/types/admin";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";

import { readTakesOverAddress } from "./readTakesOverAddress";

// A quiz for its review: its status, its type, the last note of a reviewer,
// its tags and its owner from its review state (the quiz itself does not carry them), and its
// content, read at the same time. A quiz either read does not have is not
// found; any other failure is a failure, which names the refusal when the
// API refused the panel.
export const readAdminQuiz = async (
  http: AxiosInstance,
  surveyId: string,
  language: string,
  signal?: AbortSignal,
): Promise<Exclude<AdminQuizState, { kind: "loading" }>> => {
  const [review, quiz] = await Promise.all([
    getSurveyReview(http, surveyId, signal),
    getAdminSurvey(http, surveyId, language, signal),
  ]);

  if (quiz.kind === "not-found" || review.kind === "not-found")
    return { kind: "not-found" };
  if (review.kind !== "read" || quiz.kind !== "read")
    return {
      kind: "failed",
      refusal: toAdminRefusal(review.kind) ?? toAdminRefusal(quiz.kind),
    };

  return {
    kind: "ready",
    details: quiz.details,
    status: review.item.status,
    type: review.item.type,
    reviewNote: review.item.reviewNote,
    tags: review.item.tags,
    ownerAccountId: review.item.ownerAccountId,
    takesOverAddress: await readTakesOverAddress(
      http,
      quiz.details.slugs.length === 0
        ? review.item.previousVersionId
        : undefined,
      signal,
    ),
  };
};
