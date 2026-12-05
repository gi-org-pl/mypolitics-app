import { SITE_NAME, SITE_URL } from "@/constants/document";
import {
  SCHEMA_CONTEXT,
  STRUCTURED_DATA_LANGUAGE,
} from "@/constants/organization";
import type { JsonLd } from "@/types/structured-data";

import { toOrganizationId } from "./toOrganizationId";
import { toWebSiteId } from "./toWebSiteId";

// The site itself, for the name search engines show next to its pages. No
// `SearchAction`: the site has no page of search results.
export const toWebSiteJsonLd = (): JsonLd => ({
  "@context": SCHEMA_CONTEXT,
  "@type": "WebSite",
  "@id": toWebSiteId(),
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: STRUCTURED_DATA_LANGUAGE,
  publisher: { "@id": toOrganizationId() },
});
