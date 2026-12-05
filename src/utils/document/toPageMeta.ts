import type { MetaDescriptor } from "react-router";

import { SITE_NAME, SITE_URL } from "@/constants/document";
import type { PageMetaInput } from "@/types/document";

import { toRobots } from "./toRobots";
import { toShareImageMeta } from "./toShareImageMeta";

// The head tags of a page: its title followed by the name of the site, its
// description, its one canonical address, and the same for link previews on
// Open Graph and X. The image of a preview is the site's (`getSiteMeta`)
// unless the page has its own. Every page says whether it may be indexed
// (`toRobots`): the root, and so the empty shell of the app, is not, so a
// page that may be has to say it. Its structured data, if any, follows as one
// JSON-LD block per type.
export const toPageMeta = ({
  title,
  description,
  path,
  image,
  isTitleStandalone = false,
  noIndex = false,
  structuredData = [],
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
    { name: "robots", content: toRobots(noIndex) },
    ...structuredData.map((block) => ({ "script:ld+json": block })),
  ];
};
