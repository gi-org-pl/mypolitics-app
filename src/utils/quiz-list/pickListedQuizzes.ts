import type { QuizListItem } from "@/services/api/schemas/quizListItem";
import { uniqueBy } from "@/utils/array/uniqueBy";

import { getListedSlug } from "./getListedSlug";

// One item per quiz, in the order of the list: the versions of a quiz share
// its project, and each of them may be published with the same tags. The
// version with the quiz's address is the one shown, or the first of them.
export const pickListedQuizzes = (
  items: readonly QuizListItem[],
): QuizListItem[] => {
  const getProject = (item: QuizListItem) => item.project?.id ?? item.id;
  const withSlug = new Set(
    items.filter((item) => getListedSlug(item) !== undefined).map(getProject),
  );

  return uniqueBy(
    items.filter(
      (item) =>
        getListedSlug(item) !== undefined || !withSlug.has(getProject(item)),
    ),
    getProject,
  );
};
