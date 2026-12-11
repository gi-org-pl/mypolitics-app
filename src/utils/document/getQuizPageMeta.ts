import { i18n } from "@lingui/core";
import { t } from "@lingui/core/macro";
import type { MetaDescriptor } from "react-router";

import { SITE_URL } from "@/constants/document";
import { QUIZ_HEADS } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { QUIZ_PROJECT_IDS as QUIZ_PAGE_PROJECT_IDS } from "@/constants/quiz";
import {
  SHARE_IMAGE_HEIGHT,
  SHARE_IMAGE_TYPE,
  SHARE_IMAGE_WIDTH,
} from "@/constants/share";
import type { MetaMatch } from "@/types/document";
import { findHomeQuiz } from "@/utils/home/findHomeQuiz";
import { toOrganizationJsonLd } from "@/utils/structured-data/toOrganizationJsonLd";
import { toQuizJsonLd } from "@/utils/structured-data/toQuizJsonLd";
import { toWebPageJsonLd } from "@/utils/structured-data/toWebPageJsonLd";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";
import { stripMessageTags } from "@/utils/text/stripMessageTags";

import { getPageMeta } from "./getPageMeta";
import { toMetaKey } from "./toMetaKey";
import { toPageMeta } from "./toPageMeta";
import { withParentMeta } from "./withParentMeta";

// The head tags of the page of a quiz: its name and description, and its
// address with the slug as the app writes it, whatever the letter case of the
// address it was opened at, its own share image (drawn when the app is
// built, `quizzes.$quizSlug_.share[.png].ts`), and structured data that says
// the page is about a quiz. A quiz of the home page without a page head of
// its own (#538: its landing page is read from the temporary quiz data or the
// home page) is named and described as the home page does, with the site's
// share image. Any other address may be a quiz of the community, which only
// the browser reads (#837): until it does, the page has the head of the
// site without its robots tag, and the page adds its title, canonical
// address and robots tag once it knows the quiz, or the robots tag of the
// not-found page when there is none.
export const getQuizPageMeta = (
  slug: string | undefined,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] => {
  // Only a quiz with a page of its own has a head: a mocked quiz of the dev
  // site is not one of them, and gets the head of an unknown address.
  const knownSlug = findQuizSlug(slug, QUIZ_PAGE_PROJECT_IDS);
  const homeQuiz = findHomeQuiz(slug);

  if (knownSlug === undefined && homeQuiz?.description !== undefined) {
    const name = i18n._(homeQuiz.name);
    const description = stripMessageTags(i18n._(homeQuiz.description));
    const path = PATHS.quiz(homeQuiz.id);

    return withParentMeta(
      matches,
      toPageMeta({
        title: name,
        description,
        path,
        structuredData: [
          toOrganizationJsonLd(),
          toWebPageJsonLd(
            { name, description, path },
            toQuizJsonLd({ name, description }),
          ),
        ],
      }),
    );
  }

  if (knownSlug === undefined) {
    return withParentMeta(matches, []).filter(
      (descriptor) => toMetaKey(descriptor) !== "name:robots",
    );
  }

  const head = QUIZ_HEADS[knownSlug];
  const path = PATHS.quiz(knownSlug);
  const name = i18n._(head.title);
  const description = i18n._(head.description);
  const imageUrl = `${SITE_URL}${PATHS.quizShareImage(knownSlug)}`;

  return getPageMeta(
    {
      head,
      path,
      image: {
        url: imageUrl,
        type: SHARE_IMAGE_TYPE,
        width: SHARE_IMAGE_WIDTH,
        height: SHARE_IMAGE_HEIGHT,
        alt: t`${name} - quiz myPolitics`,
      },
      structuredData: [
        toOrganizationJsonLd(),
        toWebPageJsonLd(
          { name, description, path },
          toQuizJsonLd({ name, description, imageUrl }),
        ),
      ],
    },
    matches,
  );
};
