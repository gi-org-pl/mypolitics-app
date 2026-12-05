import type { ReactNode } from "react";

import type { LegalDocumentData, LegalDocumentKind } from "@/types/legal";

export interface LegalDocumentProps {
  kind: LegalDocumentKind;
  document: LegalDocumentData;
  // The plain-language summary shown above the table of contents, if the
  // page has one.
  summary?: ReactNode;
}
