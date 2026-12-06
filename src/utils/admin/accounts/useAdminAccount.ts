import { useCallback, useEffect, useRef, useState } from "react";

import { getAdminAccount } from "@/services/admin/client/getAdminAccount";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import type { AdminAccount, AdminAccountState } from "@/types/admin";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";

type AdminAccountLoader = (
  accountId: string,
  signal: AbortSignal,
) => Promise<Exclude<AdminAccountState, { kind: "loading" }>>;

const readAccount: AdminAccountLoader = async (accountId, signal) => {
  const outcome = await getAdminAccount(
    getAdminHttpClient(),
    accountId,
    signal,
  );

  if (outcome.kind === "read")
    return { kind: "ready", account: outcome.account };
  if (outcome.kind === "not-found") return { kind: "not-found" };

  return { kind: "failed", refusal: toAdminRefusal(outcome.kind) };
};

// An account for its view, read once per visit and per retry. A step of
// this visit puts the account the API answered in place (`apply`); a step
// the API answered without the account reads it again in place, keeping
// the one shown until the new one comes (`refresh`). A reading that is left
// is cancelled.
export const useAdminAccount = (
  accountId: string,
  load: AdminAccountLoader = readAccount,
): {
  state: AdminAccountState;
  reload: () => void;
  apply: (account: AdminAccount) => void;
  refresh: () => void;
} => {
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<{ key: string; state: AdminAccountState }>();
  const refreshing = useRef<AbortController>(undefined);
  const key = `${accountId}|${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    load(accountId, controller.signal).then((state) => {
      if (!controller.signal.aborted)
        setRead({ key: `${accountId}|${attempt}`, state });
    });

    return () => {
      controller.abort();
      refreshing.current?.abort();
    };
  }, [load, accountId, attempt]);

  const reload = useCallback(() => setAttempt((count) => count + 1), []);

  const apply = useCallback((account: AdminAccount) => {
    setRead((current) =>
      current?.state.kind === "ready" && current.state.account.id === account.id
        ? { ...current, state: { kind: "ready", account } }
        : current,
    );
  }, []);

  const refresh = useCallback(() => {
    const controller = new AbortController();

    refreshing.current?.abort();
    refreshing.current = controller;
    load(accountId, controller.signal).then((state) => {
      if (!controller.signal.aborted && state.kind === "ready")
        apply(state.account);
    });
  }, [load, accountId, apply]);

  return {
    state: read?.key === key ? read.state : { kind: "loading" },
    reload,
    apply,
    refresh,
  };
};
