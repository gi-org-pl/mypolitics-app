import { i18n } from "@lingui/core";
import type { MetaDescriptor } from "react-router";

import { NOT_FOUND_HEAD, QUIZ_HEADS } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { MetaMatch } from "@/types/document";
import { toOrganizationJsonLd } from "@/utils/structured-data/toOrganizationJsonLd";
import { toQuizJsonLd } from "@/utils/structured-data/toQuizJsonLd";
import { toWebPageJsonLd } from "@/utils/structured-data/toWebPageJsonLd";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";

import { getPageMeta } from "./getPageMeta";

// The head tags of the page of a quiz: its name and description, and its
// address with the slug as the app writes it, whatever the letter case of the
// address it was opened at, and structured data that says the page is about a
// quiz. A quiz the app does not know ends on the not-found page, so it gets
// the head of that page and no structured data.
export const getQuizPageMeta = (
  slug: string | undefined,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] => {
  const knownSlug = findQuizSlug(slug);

  if (knownSlug === undefined) {
    return getPageMeta({ head: NOT_FOUND_HEAD, noIndex: true }, matches);
  }

  const head = QUIZ_HEADS[knownSlug];
  const path = PATHS.quiz(knownSlug);
  const name = i18n._(head.title);
  const description = i18n._(head.description);

  return getPageMeta(
    {
      head,
      path,
      structuredData: [
        toOrganizationJsonLd(),
        toWebPageJsonLd(
          { name, description, path },
          toQuizJsonLd({ name, description }),
        ),
      ],
    },
    matches,
  );
};
