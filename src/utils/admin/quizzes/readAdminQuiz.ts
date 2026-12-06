import type { AxiosInstance } from "axios";

import { getAdminSurvey } from "@/services/admin/client/getAdminSurvey";
import { listAdminSurveys } from "@/services/admin/client/listAdminSurveys";
import type { AdminQuizState } from "@/types/admin";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";

// A quiz for its review: its status from the admin list (the quiz itself
// does not carry it) and its content, read at the same time. A quiz the list
// does not have is not found; any other failure is a failure, which names
// the refusal when the API refused the panel.
export const readAdminQuiz = async (
  http: AxiosInstance,
  surveyId: string,
  language: string,
  signal?: AbortSignal,
): Promise<Exclude<AdminQuizState, { kind: "loading" }>> => {
  const [list, quiz] = await Promise.all([
    listAdminSurveys(http, signal),
    getAdminSurvey(http, surveyId, language, signal),
  ]);

  if (quiz.kind === "not-found") return { kind: "not-found" };
  if (list.kind !== "listed" || quiz.kind !== "read")
    return {
      kind: "failed",
      refusal: toAdminRefusal(list.kind) ?? toAdminRefusal(quiz.kind),
    };

  const listed = list.surveys.find(({ id }) => id === surveyId);

  return listed
    ? { kind: "ready", details: quiz.details, status: listed.status }
    : { kind: "not-found" };
};
