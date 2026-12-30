import { QUIZ_LIST_TAGS } from "@/constants/quiz-list";
import {
  type QuizListItem,
  quizListItemSchema,
} from "@/services/api/schemas/quizListItem";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { pickListedQuizzes } from "@/utils/quiz-list/pickListedQuizzes";
import { parseItems } from "@/utils/zod/parseItems";

import { apiClient } from "./apiClient";

interface QuizCatalogueItems {
  items: QuizListItem[];
  knownById: ReadonlyMap<string, QuizListEntry>; // the quizzes the caller knows with their details
}

// The published quizzes the lists of the app show, in the order of the API:
// those with any of `QUIZ_LIST_TAGS`, none when no quiz has one. The details
// of a quiz the caller already knows (`loadKnown`, called only when the list
// leaves something out) are not read again. It rejects when the list itself
// cannot be read.
export const getQuizCatalogueItems = async (
  language: string,
  loadKnown: () => Promise<readonly QuizListEntry[] | undefined>,
): Promise<QuizCatalogueItems> => {
  const { data } = await apiClient.get<unknown>("/v1/survey", {
    params: { tags: QUIZ_LIST_TAGS.join(","), lang: language },
  });

  if (!Array.isArray(data)) throw new Error("The list of quizzes is no list");

  const listed = pickListedQuizzes(parseItems(data, quizListItemSchema));
  const isComplete = listed.every((item) => item.createdAt !== undefined);
  const known = isComplete ? [] : ((await loadKnown()) ?? []);
  const knownById = new Map(
    known
      .filter(({ hasDetails }) => hasDetails)
      .map((entry) => [entry.surveyId, entry]),
  );

  return { items: listed, knownById };
};
