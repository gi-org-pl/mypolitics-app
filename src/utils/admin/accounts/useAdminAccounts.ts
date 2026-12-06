import { useCallback, useEffect, useRef, useState } from "react";

import {
  ADMIN_ACCOUNT_SEARCH_DELAY_MS,
  ADMIN_ACCOUNTS_PAGE_SIZE,
} from "@/constants/admin";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { listAdminAccounts } from "@/services/admin/client/listAdminAccounts";
import type {
  AdminAccountFilters,
  AdminAccountQuery,
  AdminAccountsOutcome,
} from "@/types/admin";

const readAccounts = (query: AdminAccountQuery, signal: AbortSignal) =>
  listAdminAccounts(getAdminHttpClient(), query, signal);

// The page of accounts the filters ask for, read again when they change and
// on a retry. A new search waits until typing pauses. While the next page is
// read, the last list read stays, marked as updating; with nothing listed yet
// (the first reading, or a failure) the outcome is undefined. A reading that
// is left is cancelled and its answer ignored.
export const useAdminAccounts = (
  { search, status, role, page }: AdminAccountFilters,
  load: (
    query: AdminAccountQuery,
    signal: AbortSignal,
  ) => Promise<AdminAccountsOutcome> = readAccounts,
): {
  outcome?: AdminAccountsOutcome;
  isUpdating: boolean;
  retry: () => void;
} => {
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<{
    key: string;
    outcome: AdminAccountsOutcome;
  }>();
  const lastSearch = useRef<string>(undefined);
  const term = search.trim();
  const key = JSON.stringify([term, status, role, page, attempt]);

  useEffect(() => {
    const controller = new AbortController();
    const delay =
      lastSearch.current !== undefined && lastSearch.current !== term
        ? ADMIN_ACCOUNT_SEARCH_DELAY_MS
        : 0;

    lastSearch.current = term;

    const ask = () =>
      load(
        {
          page,
          pageSize: ADMIN_ACCOUNTS_PAGE_SIZE,
          search: term,
          status,
          role,
        },
        controller.signal,
      ).then((outcome) => {
        if (!controller.signal.aborted) setRead({ key, outcome });
      });

    if (delay === 0) {
      ask();

      return () => controller.abort();
    }

    const timer = setTimeout(ask, delay);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [load, key, term, status, role, page]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  if (read?.key === key)
    return { outcome: read.outcome, isUpdating: false, retry };

  return read?.outcome.kind === "listed"
    ? { outcome: read.outcome, isUpdating: true, retry }
    : { outcome: undefined, isUpdating: false, retry };
};
