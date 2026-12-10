import { useCallback, useEffect, useState } from "react";

import type { AdminAccountActivityState } from "@/types/admin";

export type AdminAccountActivityLoader<Item> = (
  accountId: string,
  page: number,
  signal: AbortSignal,
) => Promise<Exclude<AdminAccountActivityState<Item>, { kind: "loading" }>>;

// A list of the sign-ins or the sessions of an account, a page at a time,
// from the first page for each account. A retry reads the page again; a
// reload starts over from the first page. A reading that is left is
// cancelled.
export const useAdminAccountActivity = <Item>(
  accountId: string,
  load: AdminAccountActivityLoader<Item>,
): {
  state: AdminAccountActivityState<Item>;
  setPage: (page: number) => void;
  retry: () => void;
  reload: () => void;
} => {
  const [paging, setPaging] = useState({ accountId, page: 1, attempt: 0 });
  const [read, setRead] = useState<{
    key: string;
    state: AdminAccountActivityState<Item>;
  }>();
  const page = paging.accountId === accountId ? paging.page : 1;
  const attempt = paging.accountId === accountId ? paging.attempt : 0;
  const key = `${accountId}|${page}|${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    load(accountId, page, controller.signal).then((state) => {
      if (controller.signal.aborted) return;

      setRead({ key: `${accountId}|${page}|${attempt}`, state });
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
    setPage,
    retry,
    reload,
  };
};
