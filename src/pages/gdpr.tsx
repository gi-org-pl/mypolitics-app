import { useLingui } from "@lingui/react/macro";

import { LegalDocument } from "@/components/legal/LegalDocument/LegalDocument";
import { getLegalDocument } from "@/utils/legal/getLegalDocument";

// How the data of a person is processed, at /gdpr: a page of its own, as
// in the legacy app. The text is the Markdown of
// `src/assets/legal/gdpr.<language>.md`, in the language of the app.
export default function GdprPage() {
  const { i18n } = useLingui();

  return (
    <div className="mx-auto box-content max-w-300 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      <LegalDocument
        kind="gdpr"
        document={getLegalDocument("gdpr", i18n.locale)}
      />
    </div>
  );
}
