import { i18n } from "@lingui/core";
import type { MetaDescriptor } from "react-router";

import { QUIZ_HEAD_FALLBACK, QUIZ_HEADS } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { MetaMatch } from "@/types/document";
import { findHomeQuiz } from "@/utils/home/findHomeQuiz";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";
import { stripMessageTags } from "@/utils/text/stripMessageTags";

import { toPageMeta } from "./toPageMeta";
import { withParentMeta } from "./withParentMeta";

// The head tags of the landing page of a quiz (/quizzes/:slug): its title
// and description in the language of the app, and its one canonical address
// with the slug as the app writes it, whatever the letter case of the address
// it was opened at. A quiz of the home page the app knows no project of (#538)
// is named and described as the home page does. A slug of no quiz ends on the
// not-found page, so search engines are asked not to index it. `meta` runs outside the
// components, so the texts are translated by the app's `i18n` instance.
export const getQuizPageMeta = (
  slug: string | undefined,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] => {
  const knownSlug = findQuizSlug(slug);
  const homeQuiz = findHomeQuiz(slug);

  if (knownSlug === undefined && homeQuiz !== undefined) {
    return withParentMeta(
      matches,
      toPageMeta({
        title: i18n._(homeQuiz.name),
        description: stripMessageTags(
          homeQuiz.description === undefined
            ? i18n._(QUIZ_HEAD_FALLBACK.description)
            : i18n._(homeQuiz.description),
        ),
        path: PATHS.quiz(homeQuiz.id),
      }),
    );
  }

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
