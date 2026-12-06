import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

// A list of quizzes split into the ones with the given slugs, in the order of
// the slugs (a slug with no quiz is skipped), and the others in the order of
// the list, so that no quiz is shown twice.
export const splitHighlightedQuizzes = (
  quizzes: readonly QuizCatalogueEntry[],
  slugs: readonly string[],
): { highlighted: QuizCatalogueEntry[]; others: QuizCatalogueEntry[] } => ({
  highlighted: slugs.flatMap((slug) =>
    quizzes.filter((quiz) => quiz.slug === slug),
  ),
  others: quizzes.filter((quiz) => !slugs.includes(quiz.slug)),
});
