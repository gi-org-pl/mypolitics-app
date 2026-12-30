import type { AxiosInstance } from "axios";

import { WAITING_QUIZ_STATUS } from "@/constants/admin";
import { setSurveyType } from "@/services/admin/client/setSurveyType";
import { changeQuizStatus } from "@/services/owner-quizzes/client/changeQuizStatus";
import type {
  AdminQuizTypeOutcome,
  SurveyReviewStatus,
  SurveyType,
  SurveyTypeOutcome,
} from "@/types/admin";

import { sendQuizToReview } from "./sendQuizToReview";

// Saves the type of a quiz that is not published. The API does not edit a
// quiz in review, so that one is taken back to a draft first and sent for
// review again after - also when the type could not be saved, or when nothing
// tells whether it was taken back (sending a quiz already in review changes
// nothing). "withdrawn" is the one outcome that leaves the quiz elsewhere: a
// draft that could not be sent again.
export const saveQuizType = async (
  http: AxiosInstance,
  surveyId: string,
  status: SurveyReviewStatus,
  type: SurveyType,
): Promise<AdminQuizTypeOutcome> => {
  if (status !== WAITING_QUIZ_STATUS)
    return setSurveyType(http, surveyId, type);

  const taken = await changeQuizStatus(http, surveyId, "DRAFT");

  if (
    !taken.ok &&
    taken.error !== "failed" &&
    taken.error !== "unreachable" &&
    taken.error !== "not-ready" // only a send for review is ever not ready
  )
    return { kind: taken.error };

  const saved: SurveyTypeOutcome = taken.ok
    ? await setSurveyType(http, surveyId, type)
    : { kind: "failed" };

  const isSent = await sendQuizToReview(http, surveyId);

  return isSent || !taken.ok
    ? saved
    : { kind: "withdrawn", isTypeSaved: saved.kind === "saved" };
};
