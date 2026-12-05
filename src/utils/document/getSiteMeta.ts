import { t } from "@lingui/core/macro";
import type { MetaDescriptor } from "react-router";

import { OG_LOCALE, SHARE_IMAGE } from "@/constants/document";

import { getShellMeta } from "./getShellMeta";
import { toShareImageMeta } from "./toShareImageMeta";

// The head tags of the root route, which every page starts from: the kind and
// language of its link preview and the image of the site. The root route
// exports them as its `meta`, so a route can replace any of them
// (`withParentMeta`), which a tag written into the root layout would not
// allow.
//
// They are also the whole head of the empty shell of the app, the HTML the
// host serves for every address without a page of its own - mostly results,
// whose address is a key to a person's views. So by default a page is
// described as a result and is not to be indexed (`getShellMeta`); a page
// that may be indexed says so in its own `meta` (`toPageMeta`). A route that
// forgets its `meta` therefore stays out of search engines.
export const getSiteMeta = (): MetaDescriptor[] => [
  ...getShellMeta(),
  { property: "og:type", content: "website" },
  { property: "og:locale", content: OG_LOCALE },
  { name: "twitter:card", content: "summary_large_image" },
  ...toShareImageMeta({ ...SHARE_IMAGE, alt: t`Logo myPolitics` }),
];
