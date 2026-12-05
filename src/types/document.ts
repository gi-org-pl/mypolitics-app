import type { MessageDescriptor } from "@lingui/core";
import type { MetaDescriptor } from "react-router";

// What the head tags of an indexed page are built from (`toPageMeta`).
export interface PageMetaInput {
  // The name of the page, without the name of the site.
  title: string;
  // What the page is about, for search results and link previews: 50 to
  // 160 characters.
  description: string;
  // The address of the page inside the site, without a query.
  path: string;
}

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
