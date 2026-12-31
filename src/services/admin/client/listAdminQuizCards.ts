import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { quizListItemSchema } from "@/services/api/schemas/quizListItem";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { toQuizListEntry } from "@/utils/quiz-list/toQuizListEntry";

// The card of every quiz by its id (GET /v1/survey/all, ADMIN): its picture,
// questions, solves and project, which the review queue does not have. The
// solves are the ones the API counts, without the fills of the old site. Not
// everyone who reviews may read it, so a refusal or a failure is no cards.
export const listAdminQuizCards = async (
  http: AxiosInstance,
  language: string,
  signal?: AbortSignal,
): Promise<ReadonlyMap<string, QuizListEntry>> => {
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(ADMIN_ENDPOINTS.surveys, {
      params: { lang: language },
      signal,
    }));
  } catch {
    return new Map();
  }

  return new Map(
    (Array.isArray(data) ? data : []).flatMap((item) => {
      const parsed = quizListItemSchema.safeParse(item);

      if (!parsed.success) return [];

      const { id, project } = parsed.data;
      const card = {
        ...toQuizListEntry(parsed.data),
        takers: project?.totalSolvedSurveys,
      };

      return [[id, card] as const];
    }),
  );
};
