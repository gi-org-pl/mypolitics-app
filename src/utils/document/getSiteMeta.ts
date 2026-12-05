import type { MetaDescriptor } from "react-router";

import { SITE_NAME } from "@/constants/document";

// The head tags every page has until its route says otherwise: the name of
// the site as the title of the document and of its link preview. The root
// route exports them as its `meta`, so a route can replace them
// (`withParentMeta`), which a tag written into the root layout would not
// allow.
export const getSiteMeta = (): MetaDescriptor[] => [
  { title: SITE_NAME },
  { property: "og:title", content: SITE_NAME },
];
