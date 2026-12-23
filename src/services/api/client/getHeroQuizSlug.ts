import { HERO_ADDRESS_TIMEOUT_MS } from "@/constants/redirects";
import { quizListItemSchema } from "@/services/api/schemas/quizListItem";
import type { QuizSpecialTag } from "@/types/quiz-tags";
import { pickHomeQuizzes } from "@/utils/quiz-catalogue/pickHomeQuizzes";
import { pickListedQuizzes } from "@/utils/quiz-list/pickListedQuizzes";
import { toQuizListEntry } from "@/utils/quiz-list/toQuizListEntry";
import { parseItems } from "@/utils/zod/parseItems";

import { apiClient } from "./apiClient";

const HERO_TAG: QuizSpecialTag = "hero";

// The slug of the quiz in the hero of the home page now, picked as the home
// page picks it; nothing when no quiz is tagged for it. The list alone is
// asked for, not the quizzes of it, so one request is enough. It rejects when
// the list cannot be read in time.
export const getHeroQuizSlug = async (
  language: string,
): Promise<string | undefined> => {
  const { data } = await apiClient.get<unknown>("/v1/survey", {
    params: { tags: HERO_TAG, lang: language },
    timeout: HERO_ADDRESS_TIMEOUT_MS,
  });

  if (!Array.isArray(data)) throw new Error("The list of quizzes is no list");

  const quizzes = pickListedQuizzes(parseItems(data, quizListItemSchema));

  return pickHomeQuizzes(quizzes.map(toQuizListEntry)).hero?.slug;
};
