import type { MetaDescriptor } from "react-router";

import { SITE_NAME, SITE_URL } from "@/constants/document";
import type { PageMetaInput } from "@/types/document";

import { toShareImageMeta } from "./toShareImageMeta";

// The head tags of a page: its title followed by the name of the site, its
// description, its one canonical address, and the same for link previews on
// Open Graph and X. The image of a preview is the site's (`getSiteMeta`)
// unless the page has its own. A page that is not to be indexed says so.
export const toPageMeta = ({
  title,
  description,
  path,
  image,
  isTitleStandalone = false,
  noIndex = false,
}: PageMetaInput): MetaDescriptor[] => {
  const url = path === undefined ? undefined : `${SITE_URL}${path}`;

  return [
    { title: isTitleStandalone ? title : `${title} | ${SITE_NAME}` },
    { name: "description", content: description },
    ...(url === undefined
      ? []
      : [
          { tagName: "link", rel: "canonical", href: url },
          { property: "og:url", content: url },
        ]),
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    ...(image === undefined ? [] : toShareImageMeta(image)),
    ...(noIndex ? [{ name: "robots", content: "noindex" }] : []),
  ];
};
