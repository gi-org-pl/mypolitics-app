import axios, { type AxiosInstance, HttpStatusCode } from "axios";

import { OWNER_QUIZ_ENDPOINTS } from "@/constants/my-quizzes";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import {
  quizStatusChangeSchema,
  surveyNotReadySchema,
} from "@/services/owner-quizzes/schemas/ownedQuiz";
import type { OwnerQuizMove, QuizStatusChangeResult } from "@/types/my-quizzes";

const ERRORS: Partial<
  Record<
    number,
    Exclude<
      QuizStatusChangeResult,
      { ok: true } | { error: "not-ready" }
    >["error"]
  >
> = {
  [HttpStatusCode.Unauthorized]: "signed-out",
  [HttpStatusCode.Forbidden]: "forbidden", // not the owner
  [HttpStatusCode.NotFound]: "not-found",
  [HttpStatusCode.Conflict]: "conflict", // not allowed from the status it is in now
};

// What the owner of a quiz may do with its status: send a draft, or a quiz
// sent back for fixes, for review ("READY_FOR_REVIEW"), or take it back from
// review ("DRAFT"). The other moves are the reviewer's. A send the API
// refuses because the quiz is not complete (422) comes with its problems.
// Never rejects.
export const changeQuizStatus = async (
  http: AxiosInstance,
  surveyId: string,
  status: OwnerQuizMove,
): Promise<QuizStatusChangeResult> => {
  try {
    const { data } = await http.put<unknown>(
      OWNER_QUIZ_ENDPOINTS.status(surveyId),
      { status },
    );
    const change = quizStatusChangeSchema.safeParse(data);

    return change.success
      ? { ok: true, ...change.data }
      : { ok: false, error: "failed" };
  } catch (error) {
    const notReady = surveyNotReadySchema.safeParse(
      axios.isAxiosError(error) &&
        error.response?.status === HttpStatusCode.UnprocessableEntity
        ? error.response.data
        : undefined,
    );

    if (notReady.success)
      return {
        ok: false,
        error: "not-ready",
        problems: notReady.data.context.problems,
      };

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
