// The constants of the legal documents also reach the config of React
// Router (the pages to prerender), which does not resolve the `@` alias:
// they import by relative paths.
import type { LegalDocumentKind } from "../types/legal";
import { PATHS } from "./paths";

// The address people write to about the service and their data, as the legal
// documents name it.
export const LEGAL_CONTACT_EMAIL = "biuro@mypolitics.pl";

// The icons a point of the summary of a legal document can have. Each is an
// inline SVG of `LegalSummaryIcon`; the front matter names one per point.
export const LEGAL_SUMMARY_ICON_NAMES = [
  "data",
  "purpose",
  "protection",
  "time",
  "recipients",
  "rights",
  "contact",
  "rules",
  "forbidden",
  "changes",
  "service",
] as const;

// A summary has either no points or four to six.
export const LEGAL_SUMMARY_SIZE = { min: 4, max: 6 } as const;

// The anchor of the full text of a document, where the link that skips its
// summary leads.
export const LEGAL_DOCUMENT_TEXT_ID = "pelna-tresc";

// The page of each legal document.
export const LEGAL_DOCUMENT_PATHS: Record<LegalDocumentKind, string> = {
  terms: PATHS.terms,
  privacy: PATHS.privacy,
  gdpr: PATHS.gdpr,
};
