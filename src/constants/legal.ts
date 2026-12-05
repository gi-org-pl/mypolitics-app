// The constants of the legal documents also reach the config of React
// Router (the pages to prerender), which does not resolve the `@` alias:
// they import by relative paths.
import type { LegalDocumentKind } from "../types/legal";
import { PATHS } from "./paths";

// The address people write to about the service and their data, as the legal
// documents name it.
export const LEGAL_CONTACT_EMAIL = "biuro@mypolitics.pl";

// The page of each legal document.
export const LEGAL_DOCUMENT_PATHS: Record<LegalDocumentKind, string> = {
  terms: PATHS.terms,
  privacy: PATHS.privacy,
  gdpr: PATHS.gdpr,
};
