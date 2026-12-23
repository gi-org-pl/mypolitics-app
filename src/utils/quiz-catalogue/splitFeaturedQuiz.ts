import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

// A list of quizzes split into the featured one, with a slug, and the others
// in the order of the list, so that no quiz is shown twice.
export const splitFeaturedQuiz = (
  quizzes: readonly QuizCatalogueEntry[],
  slug?: string,
): { featured?: QuizCatalogueEntry; others: QuizCatalogueEntry[] } => ({
  featured: quizzes.find((quiz) => quiz.slug === slug),
  others: quizzes.filter((quiz) => quiz.slug !== slug),
});
