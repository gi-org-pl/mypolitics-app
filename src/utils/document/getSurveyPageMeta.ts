import type { MetaDescriptor } from "react-router";

import type { MetaMatch } from "@/types/document";

import { withParentMeta } from "./withParentMeta";

// The head tags of the questionnaire of a quiz (/surveys/:slug): a step of
// the quiz's landing page, not a page of its own in search. Search engines
// are asked not to index it but to follow its links.
export const getSurveyPageMeta = (
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] =>
  withParentMeta(matches, [{ name: "robots", content: "noindex, follow" }]);
