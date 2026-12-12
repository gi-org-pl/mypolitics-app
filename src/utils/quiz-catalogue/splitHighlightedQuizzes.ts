import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

// A list of quizzes split into the highlighted ones that are in it, in the
// order of the highlighted list, and the others in the order of the list, so
// that no quiz is shown twice.
export const splitHighlightedQuizzes = (
  quizzes: readonly QuizCatalogueEntry[],
  highlighted: readonly QuizCatalogueEntry[],
): { highlighted: QuizCatalogueEntry[]; others: QuizCatalogueEntry[] } => {
  const slugs = new Set(quizzes.map((quiz) => quiz.slug));
  const picked = highlighted.filter((quiz) => slugs.has(quiz.slug));
  const pickedSlugs = new Set(picked.map((quiz) => quiz.slug));

  return {
    highlighted: picked,
    others: quizzes.filter((quiz) => !pickedSlugs.has(quiz.slug)),
  };
};
