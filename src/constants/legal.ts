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
export const LEGAL_DOCUMENT_TEXT_ID = "full-text";

// The page of each legal document.
export const LEGAL_DOCUMENT_PATHS: Record<LegalDocumentKind, string> = {
  terms: PATHS.terms,
  privacy: PATHS.privacy,
  gdpr: PATHS.gdpr,
};

// The anchors the legal documents had before every anchor became English,
// and the anchor each one is now. A saved link or a link of another site
// still carries them; the page replaces such a hash on load. The keys must
// keep matching those old addresses.
export const LEGACY_LEGAL_ANCHORS: Record<string, string> = {
  "pelna-tresc": LEGAL_DOCUMENT_TEXT_ID,
  "cele-przetwarzania-danych": "purposes-of-processing",
  "jakie-dane-sa-gromadzone": "what-data-is-collected",
  "czym-sa-specjalne-kategorie-danych": "special-categories-of-data",
  "jak-dbamy-o-informacje": "how-we-protect-information",
  "prawa-uzytkownika": "user-rights",
  "uzywane-pliki-cookies": "cookies-used",
  "i-pojecia-ogolne": "general-terms",
  "ii-postanowienia-ogolne": "general-provisions",
  "iii-warunki-uzywania-serwisu": "terms-of-using-the-service",
  "iv-warunki-komunikacji-i-swiadczenia-pozostalych-uslug-w-serwisie":
    "communication-and-other-services",
  "v-gromadzenie-danych-o-uslugobiorcach": "data-collection-about-users",
  "vi-prawa-autorskie": "copyright",
  "vii-zmiany-regulaminu": "changes-to-the-terms",
  "viii-postanowienia-koncowe": "final-provisions",
};
