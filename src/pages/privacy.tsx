import { useLingui } from "@lingui/react/macro";
import type { MetaArgs } from "react-router";

import { LegalDocument } from "@/components/legal/LegalDocument/LegalDocument";
import { getLegalDocument } from "@/utils/legal/getLegalDocument";
import { getLegalPageMeta } from "@/utils/legal/getLegalPageMeta";

// Its own title, description and canonical address; the page is indexed.
export const meta = ({ matches }: MetaArgs) =>
  getLegalPageMeta("privacy", matches);

// The privacy policy, at /privacy. The text is the Markdown of
// `src/assets/legal/privacy.<language>.md`, in the language of the app.
export default function PrivacyPage() {
  const { i18n } = useLingui();

  return (
    <div className="mx-auto box-content max-w-300 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      <LegalDocument
        kind="privacy"
        document={getLegalDocument("privacy", i18n.locale)}
      />
    </div>
  );
}
