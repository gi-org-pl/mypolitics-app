import { Trans, useLingui } from "@lingui/react/macro";

import type { LegalHistoryEntry } from "@/types/legal";
import { toLongDate } from "@/utils/date/toLongDate";

// One version of a document: its number and date, then what changed.
export const LegalDocumentHistoryEntry = ({
  version,
  date,
  note,
}: LegalHistoryEntry) => {
  const { i18n } = useLingui();
  const day = toLongDate(date, i18n.locale);

  return (
    <li>
      <span className="font-bold">
        <Trans>
          Wersja {version} z {day}
        </Trans>
      </span>{" "}
      {note}
    </li>
  );
};
