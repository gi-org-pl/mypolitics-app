import { i18n } from "@lingui/core";
import type { MetaDescriptor } from "react-router";

import type { MetaMatch, PageHeadInput } from "@/types/document";

import { toPageMeta } from "./toPageMeta";
import { withParentMeta } from "./withParentMeta";

// The head tags of a route on top of those of the site: its title and
// description translated into the language of the app, and the rest as given.
// `meta` runs outside the components, so the texts are translated by the
// app's `i18n` instance here.
export const getPageMeta = (
  { head, ...input }: PageHeadInput,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] =>
  withParentMeta(
    matches,
    toPageMeta({
      ...input,
      title: i18n._(head.title),
      description: i18n._(head.description),
    }),
  );
