import { i18n } from "@lingui/core";
import { t } from "@lingui/core/macro";
import type { MetaDescriptor } from "react-router";

import { SITE_URL } from "@/constants/document";
import { NOT_FOUND_HEAD, QUIZ_HEADS } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { QUIZ_PROJECT_IDS as QUIZ_PAGE_PROJECT_IDS } from "@/constants/quiz";
import {
  SHARE_IMAGE_HEIGHT,
  SHARE_IMAGE_TYPE,
  SHARE_IMAGE_WIDTH,
} from "@/constants/share";
import type { MetaMatch } from "@/types/document";
import { toOrganizationJsonLd } from "@/utils/structured-data/toOrganizationJsonLd";
import { toQuizJsonLd } from "@/utils/structured-data/toQuizJsonLd";
import { toWebPageJsonLd } from "@/utils/structured-data/toWebPageJsonLd";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";

import { getPageMeta } from "./getPageMeta";

// The head tags of the page of a quiz: its name and description, and its
// address with the slug as the app writes it, whatever the letter case of the
// address it was opened at, its own share image (drawn when the app is
// built, `quizzes.$quizSlug_.share[.png].ts`), and structured data that says
// the page is about a quiz. A quiz the app does not know ends on the
// not-found page, so it gets the head of that page and no structured data.
export const getQuizPageMeta = (
  slug: string | undefined,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] => {
  // Only a quiz with a page of its own has a head: a mocked quiz of the dev
  // site is not one of them, and gets the head of the not-found page.
  const knownSlug = findQuizSlug(slug, QUIZ_PAGE_PROJECT_IDS);

  if (knownSlug === undefined) {
    return getPageMeta({ head: NOT_FOUND_HEAD, noIndex: true }, matches);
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
