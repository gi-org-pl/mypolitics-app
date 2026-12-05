import { SITE_URL } from "@/constants/document";
import {
  ORGANIZATION_LOGO_PATH,
  ORGANIZATION_NAME,
  ORGANIZATION_URL,
  SCHEMA_CONTEXT,
} from "@/constants/organization";
import { SOCIAL_PROFILE_URLS } from "@/constants/social";
import type { JsonLd } from "@/types/structured-data";

import { toOrganizationId } from "./toOrganizationId";

// The organisation behind the site: its name, its address, its logo and the
// profiles of myPolitics that the footer links to. Only what the site shows.
export const toOrganizationJsonLd = (): JsonLd => ({
  "@context": SCHEMA_CONTEXT,
  "@type": "Organization",
  "@id": toOrganizationId(),
  name: ORGANIZATION_NAME,
  url: ORGANIZATION_URL,
  logo: `${SITE_URL}${ORGANIZATION_LOGO_PATH}`,
  sameAs: Object.values(SOCIAL_PROFILE_URLS),
});
