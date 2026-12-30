import { useLingui } from "@lingui/react";

import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import type { QuizListEntry } from "@/types/quiz-catalogue";

// The quiz of the lists with a slug, when a page of this visit has already
// read them: what can be shown of it before its own answer comes. It asks for
// nothing, and in the prerender and on the first page of a visit it knows no
// quiz.
export const useKnownQuiz = (slug: string): QuizListEntry | undefined => {
  const { i18n } = useLingui();
  const wanted = slug.toLowerCase();

  return quizCatalogueStore
    .peek(i18n.locale)
    ?.find((quiz) => quiz.slug === wanted);
};
