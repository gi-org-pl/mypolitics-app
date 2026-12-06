import { useEffect } from "react";

import type { AdminAccountsOutcome } from "@/types/admin";

// An address with a page past the last one (an old or edited link) gets an
// empty page from the API: the list then moves to its last page, or to the
// first when there is no account at all, instead of saying there are none.
// Only the reading of that very page counts, not the one still shown while
// the next is read.
export const useLastAccountPage = (
  outcome: AdminAccountsOutcome | undefined,
  page: number,
  onPage: (page: number) => void,
) => {
  const read = outcome?.kind === "listed" ? outcome.page : undefined;
  const last = read ? Math.max(read.totalPages, 1) : page;
  const lastPage =
    read && read.page === page && read.accounts.length === 0 && last < page
      ? last
      : undefined;

  useEffect(() => {
    if (lastPage !== undefined) onPage(lastPage);
  }, [lastPage, onPage]);
};
