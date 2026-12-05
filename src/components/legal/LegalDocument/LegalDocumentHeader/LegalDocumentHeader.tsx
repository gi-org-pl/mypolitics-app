import { useLingui } from "@lingui/react/macro";

import { toLongDate } from "@/utils/date/toLongDate";

import type { LegalDocumentHeaderProps } from "./LegalDocumentHeader.types";
import { LegalDocumentHeaderField } from "./LegalDocumentHeaderField/LegalDocumentHeaderField";

// The title of the document, the one first-level heading of the page, and
// below it the version in force and its dates. A version that is not
// published yet has no date it takes effect, and the line leaves it out.
export const LegalDocumentHeader = ({
  title,
  version,
  lastUpdated,
  effectiveFrom,
}: LegalDocumentHeaderProps) => {
  const { t, i18n } = useLingui();

  return (
    <header className="flex w-full flex-col gap-3">
      <h1 className="font-(family-name:--font-family-poppins) text-2xl leading-tight font-bold wrap-break-word md:text-[32px]">
        {title}
      </h1>

      <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm leading-normal">
        <LegalDocumentHeaderField term={t`Wersja`} value={version} />
        {effectiveFrom && (
          <LegalDocumentHeaderField
            term={t`Obowiązuje od`}
            value={toLongDate(effectiveFrom, i18n.locale)}
          />
        )}
        <LegalDocumentHeaderField
          term={t`Ostatnia zmiana treści`}
          value={toLongDate(lastUpdated, i18n.locale)}
        />
      </dl>
    </header>
  );
};
