import { Trans, useLingui } from "@lingui/react/macro";

import { AdminOwnerOption } from "./AdminOwnerOption/AdminOwnerOption";
import type { AdminOwnerResultsProps } from "./AdminOwnerResults.types";

// What the owner search found: nothing before anything is typed, a quiet
// line while it asks and when it finds nobody or fails, the accounts
// otherwise - one of them chosen at most.
export const AdminOwnerResults = ({
  results,
  selectedId,
  onSelect,
}: AdminOwnerResultsProps) => {
  const { t } = useLingui();

  if (results.kind === "idle") return null;

  if (results.kind !== "listed" || results.accounts.length === 0)
    return (
      <p
        aria-live="polite"
        aria-busy={results.kind === "loading"}
        className="text-sm leading-5 text-gi-dark-gray"
      >
        {results.kind === "loading" ? (
          <Trans>Szukamy…</Trans>
        ) : results.kind === "failed" ? (
          <Trans>Nie udało się wyszukać. Spróbuj jeszcze raz.</Trans>
        ) : (
          <Trans>Nikogo nie znaleźliśmy</Trans>
        )}
      </p>
    );

  return (
    <ul aria-label={t`Znalezione konta`} className="flex flex-col gap-2">
      {results.accounts.map((account) => (
        <AdminOwnerOption
          key={account.id}
          account={account}
          isSelected={account.id === selectedId}
          onSelect={() => onSelect(account.id)}
        />
      ))}
    </ul>
  );
};
