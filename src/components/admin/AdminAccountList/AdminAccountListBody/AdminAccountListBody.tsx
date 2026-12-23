import { Pagination } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";

import { AdminLoadError } from "../../AdminLoadError/AdminLoadError";
import { SKELETON_ROW_COUNT } from "./AdminAccountListBody.constants";
import type { AdminAccountListBodyProps } from "./AdminAccountListBody.types";
import { AdminAccountRow } from "./AdminAccountRow/AdminAccountRow";
import { AdminAccountTable } from "./AdminAccountTable/AdminAccountTable";

// The accounts of the page: grey rows while the first page is read, a retry
// when it could not be, one line when nothing matches. From a tablet up a
// table, on a phone the rows of the quiz list. While the next page is read
// the last one stays, faded. The pages show when there is more than one.
export const AdminAccountListBody = ({
  outcome,
  isUpdating,
  filters,
  onPageChange,
  onRetry,
}: AdminAccountListBodyProps) => {
  const { t } = useLingui();

  if (!outcome)
    return (
      <ul
        aria-busy
        aria-label={t`Wczytujemy konta`}
        className="flex flex-col gap-2"
      >
        {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
          <li
            key={index}
            className="h-14 animate-pulse rounded-2xl bg-gi-ash motion-reduce:animate-none"
          />
        ))}
      </ul>
    );

  if (outcome.kind !== "listed") return <AdminLoadError onRetry={onRetry} />;

  const { accounts, page, totalPages } = outcome.page;
  const isFiltered = Boolean(
    filters.search.trim() || filters.status || filters.role,
  );

  return (
    <div
      aria-busy={isUpdating}
      className={`flex flex-col gap-4 transition-opacity ${isUpdating ? "opacity-60" : ""}`}
    >
      {accounts.length === 0 ? (
        <p className={NOTICE_CARD_CLASS_NAME}>
          {isFiltered ? (
            <Trans>Żadne konto nie pasuje</Trans>
          ) : (
            <Trans>Brak kont</Trans>
          )}
        </p>
      ) : (
        <>
          <div className="hidden md:block">
            <AdminAccountTable accounts={accounts} />
          </div>
          <ul className="flex flex-col gap-2 md:hidden">
            {accounts.map((account) => (
              <AdminAccountRow key={account.id} account={account} />
            ))}
          </ul>
        </>
      )}
      {totalPages > 1 && (
        <Pagination
          aria-label={t`Strony listy kont`}
          className="self-center md:self-end"
          page={Math.min(page, totalPages)}
          totalPages={totalPages}
          onChange={onPageChange}
        />
      )}
    </div>
  );
};
