import axios, { type AxiosInstance, HttpStatusCode } from "axios";

import { OWNER_QUIZ_ENDPOINTS } from "@/constants/my-quizzes";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import {
  newVersionConflictSchema,
  newVersionSchema,
} from "@/services/owner-quizzes/schemas/ownedQuiz";
import type { NewVersionResult } from "@/types/my-quizzes";

const ERRORS: Partial<
  Record<number, Exclude<NewVersionResult, { ok: true }>["error"]>
> = {
  [HttpStatusCode.Unauthorized]: "signed-out",
  [HttpStatusCode.Forbidden]: "forbidden", // not the owner
  [HttpStatusCode.NotFound]: "not-found",
  [HttpStatusCode.Conflict]: "conflict", // not published
};

// Starts a new version of a published quiz (POST /v1/survey/:id/edit): the
// API copies it into a draft of its owner, which goes through the review
// like any quiz, while the published one keeps taking answers. A version
// already in progress (409 with its id) is that version. The request has
// no body but must say it is JSON, as every signed-in write. Never rejects.
export const startNewVersion = async (
  http: AxiosInstance,
  surveyId: string,
): Promise<NewVersionResult> => {
  try {
    const { data } = await http.post<unknown>(
      OWNER_QUIZ_ENDPOINTS.newVersion(surveyId),
      {},
    );
    const created = newVersionSchema.safeParse(data);

    return created.success
      ? { ok: true, surveyId: created.data.id }
      : { ok: false, error: "failed" };
  } catch (error) {
    const inProgress = newVersionConflictSchema.safeParse(
      axios.isAxiosError(error) ? error.response?.data : undefined,
    );

    if (inProgress.success)
      return { ok: true, surveyId: inProgress.data.context.newVersionId };

    const failure = readAccountFailure(error);
    const known = failure.kind === "reply" ? ERRORS[failure.status] : undefined;

    return { ok: false, error: known ?? "failed" };
  }
};
