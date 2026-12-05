import type { MetaDescriptor } from "react-router";

import { SITE_NAME, SITE_URL } from "@/constants/document";

interface PageMetaInput {
  // The name of the page, without the name of the site.
  title: string;
  // What the page is about, for search results and link previews: 50 to
  // 160 characters.
  description: string;
  // The address of the page inside the site, without a query.
  path: string;
}

// The head tags of a page that search engines index: its title followed by
// the name of the site, its description, its one canonical address, and the
// same for link previews. The image of a preview stays the one of the root
// layout.
export const toPageMeta = ({
  title,
  description,
  path,
}: PageMetaInput): MetaDescriptor[] => {
  const url = `${SITE_URL}${path}`;

  return [
    { title: `${title} | ${SITE_NAME}` },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
};
