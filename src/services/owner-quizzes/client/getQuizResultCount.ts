import { OWNER_QUIZ_ENDPOINTS } from "@/constants/my-quizzes";
import { apiClient } from "@/services/api/client/apiClient";
import { toRequestConfig } from "@/services/api/utils/request/toRequestConfig";
import { quizStatsSchema } from "@/services/owner-quizzes/schemas/ownedQuiz";
import type { ApiRequestOptions } from "@/types/api";

// How many results a quiz has, from its public statistics (the API keeps
// them for five minutes). Nothing when they cannot be had: the count is
// extra information on a card, never a reason for an error. Never rejects.
export const getQuizResultCount = async (
  surveyId: string,
  options?: ApiRequestOptions,
): Promise<number | undefined> => {
  try {
    const { data } = await apiClient.get<unknown>(
      OWNER_QUIZ_ENDPOINTS.stats(surveyId),
      toRequestConfig(options),
    );
    const stats = quizStatsSchema.safeParse(data);

    return stats.success ? stats.data.total : undefined;
  } catch {
    return undefined;
  }
};
