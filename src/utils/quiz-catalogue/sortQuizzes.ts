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

const byScore = byKnown(({ ranking }) => ranking?.score, -1);
const byCompletions = byKnown(
  ({ ranking, takers }) => ranking?.completions ?? takers,
  -1,
);

const COMPARE: Record<QuizSort, Compare> = {
  recommended: (a, b) => byScore(a, b) || byCompletions(a, b),
  popular: byKnown(({ takers }) => takers, -1),
  newest: byKnown(
    ({ publishedAt }) =>
      publishedAt === undefined ? undefined : Date.parse(publishedAt),
    -1,
  ),
  shortest: byKnown(({ minutes }) => minutes, 1),
};

const bySlug: Compare = (a, b) => a.slug.localeCompare(b.slug);

// A new list of the quizzes in the order asked for: the best scored (of equal
// scores the most completed), the most taken, the newest or the shortest
// first. Quizzes the order cannot tell apart go by their slug, which does not
// change with the language the names are shown in.
export const sortQuizzes = <Quiz extends QuizCatalogueEntry>(
  quizzes: readonly Quiz[],
  sort: QuizSort,
): Quiz[] => [...quizzes].sort((a, b) => COMPARE[sort](a, b) || bySlug(a, b));
