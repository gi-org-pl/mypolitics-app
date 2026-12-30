import type { AxiosInstance } from "axios";

import { changeQuizStatus } from "@/services/owner-quizzes/client/changeQuizStatus";

// Sends a quiz the panel took back from review for review again, with a
// second try after no answer. Resolves to whether it is in review.
export const sendQuizToReview = async (
  http: AxiosInstance,
  surveyId: string,
): Promise<boolean> => {
  const sent = await changeQuizStatus(http, surveyId, "READY_FOR_REVIEW");

  if (sent.ok || (sent.error !== "failed" && sent.error !== "unreachable"))
    return sent.ok;

  return (await changeQuizStatus(http, surveyId, "READY_FOR_REVIEW")).ok;
};
