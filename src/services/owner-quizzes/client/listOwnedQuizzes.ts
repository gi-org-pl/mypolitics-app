import { type AxiosInstance, HttpStatusCode } from "axios";

import { OWNER_QUIZ_ENDPOINTS } from "@/constants/my-quizzes";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import { ownedQuizSchema } from "@/services/owner-quizzes/schemas/ownedQuiz";
import type { OwnedQuiz } from "@/types/my-quizzes";

// Statuses that mean "no account here": no session (401), or the API has
// accounts switched off (404).
const SIGNED_OUT_STATUSES: number[] = [
  HttpStatusCode.Unauthorized,
  HttpStatusCode.NotFound,
];

// The quizzes the signed-in person owns, in every status, newest first; null
// without a session. A quiz the app cannot read is left out rather than
// costing the author the whole list. Rejects when the API cannot be reached,
// fails, or answers something that is not a list.
export const listOwnedQuizzes = async (
  http: AxiosInstance,
  language: string,
): Promise<OwnedQuiz[] | null> => {
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(OWNER_QUIZ_ENDPOINTS.owned, {
      params: { lang: language },
    }));
  } catch (error) {
    const failure = readAccountFailure(error);

    if (
      failure.kind === "reply" &&
      SIGNED_OUT_STATUSES.includes(failure.status)
    )
      return null;

    throw new Error("The owned quizzes could not be read", { cause: failure });
  }

  if (!Array.isArray(data)) throw new Error("The owned quizzes are not a list");

  return data.flatMap((item) => {
    const quiz = ownedQuizSchema.safeParse(item);

    return quiz.success ? [quiz.data] : [];
  });
};
