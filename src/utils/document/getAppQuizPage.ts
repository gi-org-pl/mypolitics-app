import { i18n } from "@lingui/core";

import { QUIZ_HEADS } from "@/constants/page-heads";
import { QUIZ_PROJECT_IDS as QUIZ_PAGE_PROJECT_IDS } from "@/constants/quiz";
import type { QuizPageText } from "@/types/quiz-catalogue";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";

// The page of a quiz the app has a head for by itself (`QUIZ_HEADS`), in the
// language of the app, with the slug as the app writes it, whatever the
// letter case of the given one; nothing for any other quiz.
export const getAppQuizPage = (
  slug: string | undefined,
): QuizPageText | undefined => {
  const knownSlug = findQuizSlug(slug, QUIZ_PAGE_PROJECT_IDS);

  if (knownSlug === undefined) return undefined;

  const { title, description } = QUIZ_HEADS[knownSlug];

  return {
    slug: knownSlug,
    name: i18n._(title),
    description: i18n._(description),
  };
};
