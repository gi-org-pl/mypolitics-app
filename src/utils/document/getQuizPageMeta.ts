import type { MetaDescriptor } from "react-router";

import { NOT_FOUND_HEAD, QUIZ_HEADS } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { MetaMatch } from "@/types/document";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";

import { getPageMeta } from "./getPageMeta";

// The head tags of the page of a quiz: its name and description, and its
// address with the slug as the app writes it, whatever the letter case of the
// address it was opened at. A quiz the app does not know ends on the
// not-found page, so it gets the head of that page.
export const getQuizPageMeta = (
  slug: string | undefined,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] => {
  const knownSlug = findQuizSlug(slug);

  return knownSlug === undefined
    ? getPageMeta({ head: NOT_FOUND_HEAD, noIndex: true }, matches)
    : getPageMeta(
        { head: QUIZ_HEADS[knownSlug], path: PATHS.quiz(knownSlug) },
        matches,
      );
};
