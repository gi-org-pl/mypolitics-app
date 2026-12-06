import type { QuizCatalogueEntry, QuizSort } from "@/types/quiz-catalogue";

type Compare = (a: QuizCatalogueEntry, b: QuizCatalogueEntry) => number;

// A missing value goes after every known one, whichever way the list runs.
const byKnown =
  (read: (quiz: QuizCatalogueEntry) => number | undefined, sign: 1 | -1) =>
  (a: QuizCatalogueEntry, b: QuizCatalogueEntry) => {
    const left = read(a);
    const right = read(b);

    if (left === undefined || right === undefined) {
      return Number(left === undefined) - Number(right === undefined);
    }

    return sign * (left - right);
  };

const COMPARE: Record<QuizSort, Compare> = {
  popular: byKnown(({ takers }) => takers, -1),
  newest: byKnown(
    ({ publishedAt }) =>
      publishedAt === undefined ? undefined : Date.parse(publishedAt),
    -1,
  ),
  shortest: byKnown(({ minutes }) => minutes, 1),
};

// A new list of the quizzes in the order asked for: the most taken, the
// newest or the shortest first. Quizzes the order cannot tell apart keep
// their order in the catalogue.
export const sortQuizzes = (
  quizzes: readonly QuizCatalogueEntry[],
  sort: QuizSort,
): QuizCatalogueEntry[] => [...quizzes].sort(COMPARE[sort]);
