import { useCallback, useEffect, useState } from "react";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import type {
  AccountAuditEntry,
  AccountSuspension,
  AdminAccountHistoryState,
} from "@/types/admin";

import { readAdminAccountHistory } from "./readAdminAccountHistory";
import { toAccountSuspension } from "./toAccountSuspension";

type AdminAccountHistoryLoader = (
  accountId: string,
  page: number,
  signal: AbortSignal,
) => Promise<Exclude<AdminAccountHistoryState, { kind: "loading" }>>;

const readHistory: AdminAccountHistoryLoader = (accountId, page, signal) =>
  readAdminAccountHistory(getAdminHttpClient(), accountId, page, signal);

// The history of an account, a page at a time, from the first page for
// each account. A retry reads the page again; after a step of this visit
// the history starts over from its first page, where the step is. The last
// suspension of the account comes from the last first page read, so it
// stays while older pages are shown. A reading that is left is cancelled.
export const useAdminAccountHistory = (
  accountId: string,
  load: AdminAccountHistoryLoader = readHistory,
): {
  state: AdminAccountHistoryState;
  suspension?: AccountSuspension;
  setPage: (page: number) => void;
  retry: () => void;
  reload: () => void;
} => {
  const [paging, setPaging] = useState({ accountId, page: 1, attempt: 0 });
  const [read, setRead] = useState<{
    key: string;
    state: AdminAccountHistoryState;
  }>();
  const [firstPage, setFirstPage] = useState<{
    accountId: string;
    entries: AccountAuditEntry[];
  }>();
  const page = paging.accountId === accountId ? paging.page : 1;
  const attempt = paging.accountId === accountId ? paging.attempt : 0;
  const key = `${accountId}|${page}|${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    load(accountId, page, controller.signal).then((state) => {
      if (controller.signal.aborted) return;

      setRead({ key: `${accountId}|${page}|${attempt}`, state });

      if (state.kind === "ready" && page === 1)
        setFirstPage({ accountId, entries: state.history.entries });
    });

    return () => controller.abort();
  }, [load, accountId, page, attempt]);

  const setPage = useCallback(
    (next: number) =>
      setPaging((current) => ({
        accountId,
        page: next,
        attempt: current.attempt,
      })),
    [accountId],
  );

  const retry = useCallback(
    () =>
      setPaging((current) => ({
        accountId,
        page: current.accountId === accountId ? current.page : 1,
        attempt: current.attempt + 1,
      })),
    [accountId],
  );

  const reload = useCallback(
    () =>
      setPaging((current) => ({
        accountId,
        page: 1,
        attempt: current.attempt + 1,
      })),
    [accountId],
  );

  return {
    state: read?.key === key ? read.state : { kind: "loading" },
    suspension:
      firstPage?.accountId === accountId
        ? toAccountSuspension(firstPage.entries, accountId)
        : undefined,
    setPage,
    retry,
    reload,
  };
};
