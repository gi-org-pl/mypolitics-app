import { i18n } from "@lingui/core";
import type { MetaDescriptor } from "react-router";

import { QUIZ_HEAD_FALLBACK, QUIZ_HEADS } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { MetaMatch } from "@/types/document";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";

import { toPageMeta } from "./toPageMeta";
import { withParentMeta } from "./withParentMeta";

// The head tags of the landing page of a quiz (/quizzes/:slug): its title
// and description in the language of the app, and its one canonical address
// with the slug as the app writes it, whatever the letter case of the address
// it was opened at. A quiz the app does not know ends on the not-found page,
// so search engines are asked not to index it. `meta` runs outside the
// components, so the texts are translated by the app's `i18n` instance.
export const getQuizPageMeta = (
  slug: string | undefined,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] => {
  const knownSlug = findQuizSlug(slug);

  if (knownSlug === undefined) {
    return withParentMeta(matches, [{ name: "robots", content: "noindex" }]);
  }

  const head = Object.hasOwn(QUIZ_HEADS, knownSlug)
    ? QUIZ_HEADS[knownSlug]
    : QUIZ_HEAD_FALLBACK;

  return withParentMeta(
    matches,
    toPageMeta({
      title: i18n._(head.title),
      description: i18n._(head.description),
      path: PATHS.quiz(knownSlug),
    }),
  );
};
