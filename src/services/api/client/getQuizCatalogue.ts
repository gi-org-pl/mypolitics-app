import { QUIZ_PROJECT_TAGS } from "@/constants/quiz";
import { QUIZ_LIST_DETAILS_LIMIT, QUIZ_LIST_TAGS } from "@/constants/quiz-list";
import { quizListItemSchema } from "@/services/api/schemas/quizListItem";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { mapWithLimit } from "@/utils/async/mapWithLimit";
import { keepQuizDetails } from "@/utils/quiz-list/keepQuizDetails";
import { pickListedQuizzes } from "@/utils/quiz-list/pickListedQuizzes";
import { toQuizListEntry } from "@/utils/quiz-list/toQuizListEntry";
import { parseItems } from "@/utils/zod/parseItems";

import { apiClient } from "./apiClient";
import { getProjectQuizItem } from "./getProjectQuizItem";
import { getQuizListDetails } from "./getQuizListDetails";

// The published quizzes the lists of the app show, in the order of the API:
// those with any of `QUIZ_LIST_TAGS`. After them come the quizzes of
// `QUIZ_PROJECT_TAGS` whose project the list has no quiz of, with the tags
// kept there; the hero's tag is left out when a quiz of the API has it, as
// the hero shows one quiz. What the list leaves out is asked for quiz by
// quiz, except for a quiz the caller already knows it of (`loadKnown`, called
// only when something is missing): a published quiz does not change, and a new
// version of it has an identifier of its own. It rejects when the list itself
// cannot be read.
export const getQuizCatalogue = async (
  language: string,
  loadKnown: () => Promise<readonly QuizListEntry[] | undefined>,
): Promise<QuizListEntry[]> => {
  const { data } = await apiClient.get<unknown>("/v1/survey", {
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
  const items = [...listed, ...added.filter((item) => item !== undefined)];

  return mapWithLimit(items, QUIZ_LIST_DETAILS_LIMIT, async (item) => {
    const entry = toQuizListEntry(item);
    const knownEntry = knownById.get(entry.surveyId);

    if (entry.hasDetails) return entry;
    if (knownEntry) return keepQuizDetails(entry, knownEntry);

    const details = await getQuizListDetails(item.id, language);

    return details ? toQuizListEntry({ ...item, ...details }) : entry;
  });
};
