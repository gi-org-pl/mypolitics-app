import { QUIZ_LIST_DETAILS_LIMIT } from "@/constants/quiz-list";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { mapWithLimit } from "@/utils/async/mapWithLimit";
import { keepQuizDetails } from "@/utils/quiz-list/keepQuizDetails";
import { toQuizListEntry } from "@/utils/quiz-list/toQuizListEntry";
import { withQuizRanking } from "@/utils/quiz-score/withQuizRanking";

import { getQuizCatalogueItems } from "./getQuizCatalogueItems";
import { getQuizListDetails } from "./getQuizListDetails";

// The quizzes of the lists (`getQuizCatalogueItems`) with everything their
// cards show. What the list leaves out is asked for quiz by quiz, except for a
// quiz the caller already knows it of (`loadKnown`, called only when something
// is missing): a published quiz does not change, and a new version of it has
// an identifier of its own. Each quiz comes with its place in the recommended
// order, as of the reading. It rejects when the list itself cannot be read.
export const getQuizCatalogue = async (
  language: string,
  loadKnown: () => Promise<readonly QuizListEntry[] | undefined>,
): Promise<QuizListEntry[]> => {
  const { items, knownById } = await getQuizCatalogueItems(language, loadKnown);

  const quizzes = await mapWithLimit(
    items,
    QUIZ_LIST_DETAILS_LIMIT,
    async (item) => {
      const entry = toQuizListEntry(item);
      const knownEntry = knownById.get(entry.surveyId);

      if (entry.hasDetails) return entry;
      if (knownEntry) return keepQuizDetails(entry, knownEntry);

      const details = await getQuizListDetails(item.id, language);

      return details ? toQuizListEntry({ ...item, ...details }) : entry;
    },
  );
  const now = Date.now();

  return quizzes.map((quiz) => withQuizRanking(quiz, now));
};
