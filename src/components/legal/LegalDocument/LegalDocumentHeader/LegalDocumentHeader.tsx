import { Trans, useLingui } from "@lingui/react/macro";

import { toLongDate } from "@/utils/date/toLongDate";

import type { LegalDocumentHeaderProps } from "./LegalDocumentHeader.types";

const TERM_CLASS_NAME = "after:content-[':']";

// The title of the document, the one first-level heading of the page, and
// below it the version in force and its dates. A version that is not
// published yet has no date it takes effect, and the line leaves it out.
export const LegalDocumentHeader = ({
  title,
  version,
  lastUpdated,
  effectiveFrom,
}: LegalDocumentHeaderProps) => {
  const { i18n } = useLingui();

  return (
    <header className="flex w-full flex-col gap-3">
      <h1 className="font-(family-name:--font-family-poppins) text-2xl leading-tight font-bold wrap-break-word md:text-[32px]">
        {title}
      </h1>

      <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm leading-normal">
        <div className="flex gap-1">
          <dt className={TERM_CLASS_NAME}>
            <Trans>Wersja</Trans>
          </dt>
          <dd className="font-bold">{version}</dd>
        </div>

        {effectiveFrom && (
          <div className="flex gap-1">
            <dt className={TERM_CLASS_NAME}>
              <Trans>Obowiązuje od</Trans>
            </dt>
            <dd className="font-bold">
              {toLongDate(effectiveFrom, i18n.locale)}
            </dd>
          </div>
        )}

        <div className="flex gap-1">
          <dt className={TERM_CLASS_NAME}>
            <Trans>Ostatnia zmiana treści</Trans>
          </dt>
          <dd className="font-bold">{toLongDate(lastUpdated, i18n.locale)}</dd>
        </div>
      </dl>
    </header>
  );
};
