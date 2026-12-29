import { Pagination } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";

import { AdminLoadError } from "../../AdminLoadError/AdminLoadError";
import { SKELETON_ENTRY_COUNT } from "./AdminAccountHistory.constants";
import type { AdminAccountHistoryProps } from "./AdminAccountHistory.types";
import { AdminAuditEntry } from "./AdminAuditEntry/AdminAuditEntry";

// The history of an account, newest first: grey entries while a page is
// read, a retry when it could not be, one line when there is nothing yet.
// The pages show when there is more than one, as on the account list.
export const AdminAccountHistory = ({
  state,
  accountId,
  accountName,
  onPageChange,
  onRetry,
}: AdminAccountHistoryProps) => {
  const { t } = useLingui();

  if (state.kind === "loading")
    return (
      <ul
        aria-busy
        aria-label={t`Wczytujemy historię`}
        className="flex flex-col gap-2"
      >
        {Array.from({ length: SKELETON_ENTRY_COUNT }, (_, index) => (
          <li
            key={index}
            className="h-16 animate-pulse rounded-2xl bg-gi-ash motion-reduce:animate-none"
          />
        ))}
      </ul>
    );

  if (state.kind === "failed") return <AdminLoadError onRetry={onRetry} />;

  const { entries, page, totalPages, names, titles } = state.history;

  return (
    <div className="flex flex-col gap-4">
      {entries.length === 0 ? (
        <p className={NOTICE_CARD_CLASS_NAME}>
          <Trans>Historia jest pusta</Trans>
        </p>
      ) : (
        <ul className="flex flex-col rounded-3xl border border-gi-dark-ash bg-background px-4">
          {entries.map((entry) => (
            <AdminAuditEntry
              key={entry.id}
              entry={entry}
              accountId={accountId}
              names={{ ...names, [accountId]: accountName }}
              titles={titles}
            />
          ))}
        </ul>
      )}
      {totalPages > 1 && (
        <Pagination
          aria-label={t`Strony historii`}
          className="self-center md:self-end"
          page={Math.min(page, totalPages)}
          totalPages={totalPages}
          onChange={onPageChange}
        />
      )}
    </div>
  );
};
