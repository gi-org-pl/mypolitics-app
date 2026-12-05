import { LEGAL_DOCUMENT_BODY_CLASS_NAME } from "./LegalDocumentBody.constants";
import type { LegalDocumentBodyProps } from "./LegalDocumentBody.types";

// The full text of a legal document. The HTML comes from the Markdown files
// of the repository, built by `parseLegalDocument`, never from a person or
// an API, so it is put into the page as it is.
export const LegalDocumentBody = ({ html }: LegalDocumentBodyProps) => (
  <div
    className={LEGAL_DOCUMENT_BODY_CLASS_NAME}
    dangerouslySetInnerHTML={{ __html: html }}
  />
);
