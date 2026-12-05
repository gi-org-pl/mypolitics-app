import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import type { LegalDocumentHistoryProps } from "./LegalDocumentHistory.types";
import { LegalDocumentHistoryEntry } from "./LegalDocumentHistoryEntry/LegalDocumentHistoryEntry";

// The versions of the document: number, date and what changed. Earlier texts
// are kept in the history of the repository, so the version a person
// accepted can always be found.
export const LegalDocumentHistory = ({
  history,
}: LegalDocumentHistoryProps) => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full max-w-[70ch] flex-col gap-3 border-t border-[#d4e1e4] pt-6"
    >
      <h2 id={headingId} className="text-lg leading-tight font-bold">
        <Trans>Historia wersji</Trans>
      </h2>

      <ul className="flex flex-col gap-2 text-sm leading-normal">
        {history.map((entry) => (
          <LegalDocumentHistoryEntry key={entry.version} {...entry} />
        ))}
      </ul>
    </section>
  );
};
