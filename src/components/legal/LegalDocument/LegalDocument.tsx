import { LEGAL_DOCUMENT_TEXT_ID } from "@/constants/legal";
import { useScrollToHash } from "@/utils/dom/useScrollToHash";
import { useLegacyLegalAnchor } from "@/utils/legal/useLegacyLegalAnchor";

import type { LegalDocumentProps } from "./LegalDocument.types";
import { LegalDocumentBody } from "./LegalDocumentBody/LegalDocumentBody";
import { LegalDocumentContact } from "./LegalDocumentContact/LegalDocumentContact";
import { LegalDocumentHeader } from "./LegalDocumentHeader/LegalDocumentHeader";
import { LegalDocumentHistory } from "./LegalDocumentHistory/LegalDocumentHistory";
import { LegalDocumentRelated } from "./LegalDocumentRelated/LegalDocumentRelated";
import { LegalDocumentToc } from "./LegalDocumentToc/LegalDocumentToc";

// A legal document as a page: its title with the version and dates, the
// summary if there is one, the table of contents and the full text, then
// the list of versions, the other documents and how to get in touch. On a
// phone everything is one column; from the `md` width up the table of
// contents stands on the left and stays in view while the text scrolls. In
// print the table of contents is left out, so the text takes the whole
// width again. An address with an anchor opens at that section.
export const LegalDocument = ({
  kind,
  document,
  summary,
}: LegalDocumentProps) => {
  useLegacyLegalAnchor();
  useScrollToHash();

  return (
    <article className="flex w-full flex-col gap-6 text-gi-primary md:gap-8">
      <LegalDocumentHeader
        title={document.title}
        version={document.version}
        lastUpdated={document.lastUpdated}
        effectiveFrom={document.effectiveFrom}
      />

      {summary}

      <div
        id={LEGAL_DOCUMENT_TEXT_ID}
        tabIndex={-1}
        className="flex scroll-mt-6 flex-col gap-6 outline-none md:grid md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:items-start md:gap-12 print:flex!"
      >
        <LegalDocumentToc headings={document.headings} />

        <div className="flex min-w-0 flex-col gap-10">
          <LegalDocumentBody html={document.html} />
          <LegalDocumentHistory history={document.history} />
          <LegalDocumentRelated kind={kind} />
          <LegalDocumentContact />
        </div>
      </div>
    </article>
  );
};
