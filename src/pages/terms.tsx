import { useLingui } from "@lingui/react/macro";

import { LegalDocument } from "@/components/legal/LegalDocument/LegalDocument";
import { getLegalDocument } from "@/utils/legal/getLegalDocument";

// The terms of service, at /terms. The text is the Markdown of
// `src/assets/legal/terms.<language>.md`, in the language of the app.
export default function TermsPage() {
  const { i18n } = useLingui();

  return (
    <div className="mx-auto box-content max-w-300 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      <LegalDocument
        kind="terms"
        document={getLegalDocument("terms", i18n.locale)}
      />
    </div>
  );
}
