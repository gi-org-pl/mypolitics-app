import { t } from "@lingui/core/macro";
import type { MetaDescriptor } from "react-router";

import {
  OG_LOCALE,
  SHARE_IMAGE,
  SITE_NAME,
  SITE_NOINDEX,
} from "@/constants/document";
import { NOINDEX_ROBOTS } from "@/constants/seo";

import { toShareImageMeta } from "./toShareImageMeta";

// The head tags every page has until its route says otherwise: the name of
// the site as the title of the document and of its link preview, the kind and
// language of the preview, the image of the site, and, in a build kept out of
// search engines, the robots tag that says so. The root route exports them as
// its `meta`, so a route can replace any of them (`withParentMeta`), which a
// tag written into the root layout would not allow.
export const getSiteMeta = (): MetaDescriptor[] => [
  { title: SITE_NAME },
  { property: "og:title", content: SITE_NAME },
  { property: "og:type", content: "website" },
  { property: "og:locale", content: OG_LOCALE },
  { name: "twitter:card", content: "summary_large_image" },
  ...toShareImageMeta({ ...SHARE_IMAGE, alt: t`Logo myPolitics` }),
  ...(SITE_NOINDEX ? [{ name: "robots", content: NOINDEX_ROBOTS }] : []),
];
