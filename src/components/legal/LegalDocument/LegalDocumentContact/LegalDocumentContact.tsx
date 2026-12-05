import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LEGAL_CONTACT_EMAIL } from "@/constants/legal";

// Where to write with a question about the documents, as the legacy pages
// ended: the address the documents themselves name.
export const LegalDocumentContact = () => (
  <section className="flex w-full max-w-[70ch] flex-col items-start gap-3 rounded-lg bg-gi-light-gray p-6 print:hidden">
    <p className="text-lg leading-normal">
      <Trans>
        <strong>Masz pytania?</strong> Zapraszamy do kontaktu!
      </Trans>
    </p>
    <Button
      asChild
      variant="primary"
      className={`max-w-full text-base font-bold wrap-anywhere ${FOCUS_CLASS_NAME}`}
    >
      <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>
    </Button>
  </section>
);
