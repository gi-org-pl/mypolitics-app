import type { AxiosRequestConfig } from "axios";

import { QUIZ_PROJECT_TAGS } from "@/constants/quiz";
import { QUIZ_LIST_TAGS } from "@/constants/quiz-list";
import {
  type QuizListItem,
  quizListItemSchema,
} from "@/services/api/schemas/quizListItem";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { pickListedQuizzes } from "@/utils/quiz-list/pickListedQuizzes";
import { parseItems } from "@/utils/zod/parseItems";

import { apiClient } from "./apiClient";
import { getProjectQuizItem } from "./getProjectQuizItem";

interface QuizCatalogueItems {
  items: QuizListItem[];
  knownById: ReadonlyMap<string, QuizListEntry>; // the quizzes the caller knows with their details
}

// The published quizzes the lists of the app show, in the order of the API:
// those with any of `QUIZ_LIST_TAGS`. After them come the quizzes of
// `QUIZ_PROJECT_TAGS` whose project the list has no quiz of, with the tags
// kept there; the hero's tag is left out when a quiz of the API has it, as
// the hero shows one quiz. A quiz the caller already knows (`loadKnown`,
// called only when the list leaves something out) is not read again. It
// rejects when the list itself cannot be read; `config` is that of its
// request.
export const getQuizCatalogueItems = async (
  language: string,
  loadKnown: () => Promise<readonly QuizListEntry[] | undefined>,
  config: Pick<AxiosRequestConfig, "adapter"> = {},
): Promise<QuizCatalogueItems> => {
  const { data } = await apiClient.get<unknown>("/v1/survey", {
    ...config,
    params: { tags: QUIZ_LIST_TAGS.join(","), lang: language },
  });

  if (!Array.isArray(data)) throw new Error("The list of quizzes is no list");

  const listed = pickListedQuizzes(parseItems(data, quizListItemSchema));
  const listedProjects = new Set(
    listed.map(({ project }) => project?.id.toLowerCase()),
  );
  const unlisted = Object.entries(QUIZ_PROJECT_TAGS).filter(
    ([projectId]) => !listedProjects.has(projectId),
  );
  const isComplete =
    unlisted.length === 0 &&
    listed.every((item) => item.createdAt !== undefined);
  const known = isComplete ? undefined : await loadKnown();
  const knownById = new Map(
    known
      ?.filter(({ hasDetails }) => hasDetails)
      .map((entry) => [entry.surveyId, entry]),
  );
  const hasHero = listed.some(({ tags }) => tags?.includes("hero"));
  const added = await Promise.all(
    unlisted.map(([projectId, tags]) =>
      getProjectQuizItem(
        projectId,
        tags.filter((tag) => !(hasHero && tag === "hero")),
        language,
        knownById,
      ),
    ),
  );

  return {
    items: [...listed, ...added.filter((item) => item !== undefined)],
    knownById,
  };
};
