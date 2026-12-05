import type { MessageDescriptor } from "@lingui/core";
import type { MetaDescriptor } from "react-router";

import type { JsonLd } from "./structured-data";

// The image of a link preview: an absolute address, its type, its size in
// pixels and its text alternative, already translated.
export interface ShareImage {
  url: string;
  type: string;
  width: number;
  height: number;
  alt: string;
}

// What the head tags of a page are built from (`toPageMeta`).
export interface PageMetaInput {
  // The name of the page, without the name of the site.
  title: string;
  // What the page is about, for search results and link previews: 50 to
  // 160 characters.
  description: string;
  // The address of the page inside the site, without a query. A page with
  // no address of its own (not found) has no canonical link.
  path?: string;
  // The image of its link preview, when it is not the one of the site.
  image?: ShareImage;
  // Whether the title already names the site, so that " | myPolitics" is
  // not added after it (the home page).
  isTitleStandalone?: boolean;
  // Whether search engines are asked not to index the page.
  noIndex?: boolean;
  // Blocks of structured data (JSON-LD) of the page, one per type.
  structuredData?: readonly JsonLd[];
}

// The title and description of a page, before they are translated.
export interface PageHead {
  title: MessageDescriptor;
  description: MessageDescriptor;
}

// What the head tags of a route are built from (`getPageMeta`): its texts
// before they are translated, and the rest of `PageMetaInput`.
export type PageHeadInput = Omit<PageMetaInput, "title" | "description"> & {
  head: PageHead;
};

// A route as React Router hands it to `meta`: the head tags it ended up
// with.
export interface MetaMatch {
  meta: MetaDescriptor[];
}

// The title and description of a page, before they are translated.
export interface PageHead {
  title: MessageDescriptor;
  description: MessageDescriptor;
}
