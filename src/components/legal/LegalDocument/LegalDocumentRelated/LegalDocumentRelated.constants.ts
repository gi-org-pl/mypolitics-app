import { msg } from "@lingui/core/macro";

import { PATHS } from "@/constants/paths";

import type { LegalDocumentLink } from "./LegalDocumentRelated.types";

// Every legal document of the app, in the order the links list them.
export const LEGAL_DOCUMENT_LINKS: LegalDocumentLink[] = [
  { kind: "terms", label: msg`Regulamin serwisu`, href: PATHS.terms },
  { kind: "privacy", label: msg`Polityka prywatności`, href: PATHS.privacy },
  { kind: "gdpr", label: msg`Jak przetwarzamy dane?`, href: PATHS.gdpr },
];
