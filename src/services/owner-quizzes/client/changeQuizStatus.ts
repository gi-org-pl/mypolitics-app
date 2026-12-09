import { type AxiosInstance, HttpStatusCode } from "axios";

import { OWNER_QUIZ_ENDPOINTS } from "@/constants/my-quizzes";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import { quizStatusChangeSchema } from "@/services/owner-quizzes/schemas/ownedQuiz";
import type { OwnerQuizMove, QuizStatusChangeResult } from "@/types/my-quizzes";

const ERRORS: Partial<
  Record<number, Exclude<QuizStatusChangeResult, { ok: true }>["error"]>
> = {
  [HttpStatusCode.Unauthorized]: "signed-out",
  [HttpStatusCode.Forbidden]: "forbidden", // not the owner
  [HttpStatusCode.NotFound]: "not-found",
  [HttpStatusCode.Conflict]: "conflict", // not allowed from the status it is in now
};

// What the owner of a quiz may do with its status: send a draft, or a quiz
// sent back for fixes, for review ("READY_FOR_REVIEW"), or take it back from
// review ("DRAFT"). The other moves are the reviewer's. Never rejects.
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
    const failure = readAccountFailure(error);
    const known = failure.kind === "reply" ? ERRORS[failure.status] : undefined;

    return { ok: false, error: known ?? "failed" };
  }
};
