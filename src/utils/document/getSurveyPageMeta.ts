import type { MetaDescriptor } from "react-router";

import { SITE_URL } from "@/constants/document";
import { PATHS } from "@/constants/paths";
import type { MetaMatch } from "@/types/document";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";

import { withParentMeta } from "./withParentMeta";

// The head tags of the questionnaire of a quiz (/surveys/:slug): a step of
// the quiz's landing page, not a page of its own in search. Search engines
// are asked not to index it but to follow its links, and its canonical
// address is the landing page. A quiz the app does not know is not indexed
// and has no canonical address.
export const getSurveyPageMeta = (
  slug: string | undefined,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] => {
  const knownSlug = findQuizSlug(slug);

  return withParentMeta(matches, [
    { name: "robots", content: "noindex, follow" },
    ...(knownSlug === undefined
      ? []
      : [
          {
            tagName: "link",
            rel: "canonical",
            href: `${SITE_URL}${PATHS.quiz(knownSlug)}`,
          },
        ]),
  ]);
};
