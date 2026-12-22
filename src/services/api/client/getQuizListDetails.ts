import {
  type QuizListDetails,
  quizListDetailsSchema,
} from "@/services/api/schemas/quizListItem";
import { isRefusal } from "@/services/api/utils/error/isRefusal";
import { toApiFailure } from "@/services/api/utils/error/toApiFailure";

import { apiClient } from "./apiClient";

// What the list of quizzes leaves out about one of them, read from the quiz
// itself. The API refuses a language the quiz is not written in, so a
// refusal is asked once more without one. It never rejects: a quiz that
// cannot be read gives nothing, and its card shows what the list says.
export const getQuizListDetails = async (
  surveyId: string,
  language: string,
): Promise<QuizListDetails | undefined> => {
  const url = `/v1/survey/${encodeURIComponent(surveyId)}`;

  try {
    const { data } = await apiClient
      .get<unknown>(url, { params: { lang: language } })
      .catch((error: unknown) =>
        isRefusal(toApiFailure(error))
          ? apiClient.get<unknown>(url)
          : Promise.reject(error),
      );
    const details = quizListDetailsSchema.safeParse(data).data;

    // A quiz whose day is not told is still a quiz that was read.
    return details && { ...details, createdAt: details.createdAt ?? null };
  } catch {
    return undefined;
  }
};
