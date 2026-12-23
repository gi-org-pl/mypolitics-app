import { i18n } from "@lingui/core";
import { t } from "@lingui/core/macro";
import type { MetaDescriptor } from "react-router";

import { SITE_URL } from "@/constants/document";
import { QUIZ_HEADS } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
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
import { toMetaKey } from "./toMetaKey";
import { withParentMeta } from "./withParentMeta";

// The head tags of the page of a quiz: its name and description, and its
// address with the slug as the app writes it, whatever the letter case of the
// address it was opened at, its own share image (drawn when the app is
// built, `quizzes.$quizSlug_.share[.png].ts`), and structured data that says
// the page is about a quiz. Any other address may be a quiz that only the
// browser reads from the API (#837): until it does, the page has the head of the
// site without its robots tag, and the page adds its title, canonical
// address and robots tag once it knows the quiz, or the robots tag of the
// not-found page when there is none.
export const getQuizPageMeta = (
  slug: string | undefined,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] => {
  const knownSlug = findQuizSlug(slug);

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
