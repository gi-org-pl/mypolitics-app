import { SITE_URL } from "@/constants/document";
import {
  SCHEMA_CONTEXT,
  STRUCTURED_DATA_LANGUAGE,
} from "@/constants/organization";
import type { JsonLd, JsonLdPage } from "@/types/structured-data";

import { toWebSiteId } from "./toWebSiteId";

// A page of the site: its name, description and address, as part of the site.
// `about` says what the page is about when it is more than itself (a quiz).
export const toWebPageJsonLd = (
  { name, description, path }: JsonLdPage,
  about?: JsonLd,
): JsonLd => ({
  "@context": SCHEMA_CONTEXT,
  "@type": "WebPage",
  "@id": `${SITE_URL}${path}`,
  url: `${SITE_URL}${path}`,
  name,
  description,
  inLanguage: STRUCTURED_DATA_LANGUAGE,
  isPartOf: { "@id": toWebSiteId() },
  ...(about === undefined ? {} : { about }),
});
