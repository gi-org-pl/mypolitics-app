import type { MessageDescriptor } from "@lingui/core";

import type { LegalDocumentKind } from "@/types/legal";

export interface LegalDocumentLink {
  kind: LegalDocumentKind;
  label: MessageDescriptor;
  href: string;
}

export interface LegalDocumentRelatedProps {
  // The document on the page, which the list leaves out.
  kind: LegalDocumentKind;
}
