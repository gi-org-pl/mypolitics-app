import { useEffect, useState } from "react";

import {
  OWNER_SEARCH_DELAY_MS,
  OWNER_SEARCH_PAGE_SIZE,
} from "@/constants/admin";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { listAdminAccounts } from "@/services/admin/client/listAdminAccounts";
import type { AdminAccountsOutcome, OwnerSearchState } from "@/types/admin";

export type AccountSearch = (
  search: string,
  signal: AbortSignal,
) => Promise<AdminAccountsOutcome>;

const searchAccounts: AccountSearch = (search, signal) =>
  listAdminAccounts(
    getAdminHttpClient(),
    { search, pageSize: OWNER_SEARCH_PAGE_SIZE, status: "ACTIVE" },
    signal,
  );

// The active accounts that match what is typed into the owner search, asked
// for once the typing pauses. Nothing is asked for an empty search; a search
// that is changed or left is cancelled.
export const useOwnerSearch = (
  search: string,
  load: AccountSearch = searchAccounts,
): OwnerSearchState => {
  const query = search.trim();
  const [read, setRead] = useState<{
    query: string;
    state: OwnerSearchState;
  }>();

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      load(query, controller.signal).then((outcome) => {
        if (controller.signal.aborted) return;

        setRead({
          query,
          state:
            outcome.kind === "listed"
              ? { kind: "listed", accounts: outcome.page.accounts }
              : { kind: "failed" },
        });
      });
    }, OWNER_SEARCH_DELAY_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [load, query]);

  if (!query) return { kind: "idle" };

  return read?.query === query ? read.state : { kind: "loading" };
};
