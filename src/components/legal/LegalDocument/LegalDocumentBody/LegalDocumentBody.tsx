import { LEGAL_DOCUMENT_BODY_CLASS_NAME } from "./LegalDocumentBody.constants";
import type { LegalDocumentBodyProps } from "./LegalDocumentBody.types";
import { useInternalLinkNavigation } from "./utils/useInternalLinkNavigation";

// The full text of a legal document. The HTML comes from the Markdown files
// of the repository, built by `parseLegalDocument`, never from a person or
// an API, so it is put into the page as it is. Its links to pages of the app
// open them inside the app; the click handler only takes over the clicks of
// those links, which keep working without it.
export const LegalDocumentBody = ({ html }: LegalDocumentBodyProps) => {
  const onClick = useInternalLinkNavigation();

  return (
    <div
      className={LEGAL_DOCUMENT_BODY_CLASS_NAME}
      onClick={onClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
