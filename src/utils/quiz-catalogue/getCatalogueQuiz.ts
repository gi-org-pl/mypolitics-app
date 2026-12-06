import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

// The quiz of the catalogue with a slug, whatever its letter case.
export const getCatalogueQuiz = (
  slug: string | undefined,
): QuizCatalogueEntry | undefined => {
  const wanted = slug?.toLowerCase();

  return QUIZ_CATALOGUE.find((quiz) => quiz.slug === wanted);
};
