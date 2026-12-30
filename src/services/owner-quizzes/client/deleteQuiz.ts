import { type AxiosInstance, HttpStatusCode } from "axios";

import { OWNER_QUIZ_ENDPOINTS } from "@/constants/my-quizzes";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import type { QuizDeleteResult } from "@/types/my-quizzes";

const ERRORS: Partial<
  Record<number, Exclude<QuizDeleteResult, { ok: true }>["error"]>
> = {
  [HttpStatusCode.Unauthorized]: "signed-out",
  [HttpStatusCode.Forbidden]: "forbidden", // not the owner
  [HttpStatusCode.NotFound]: "not-found",
  [HttpStatusCode.Conflict]: "conflict", // not a draft any more, or has answers
};

// Deletes a draft of the account (DELETE /v1/survey/:id): the API takes it
// from its owner while it is a draft or sent back for fixes and has no
// answers, with everything in it. Never rejects.
export const deleteQuiz = async (
  http: AxiosInstance,
  surveyId: string,
): Promise<QuizDeleteResult> => {
  try {
    await http.delete(OWNER_QUIZ_ENDPOINTS.survey(surveyId));

    return { ok: true };
  } catch (error) {
    const failure = readAccountFailure(error);

    return {
      ok: false,
      error:
        failure.kind === "reply"
          ? (ERRORS[failure.status] ?? "failed")
          : "unreachable",
    };
  }
};
