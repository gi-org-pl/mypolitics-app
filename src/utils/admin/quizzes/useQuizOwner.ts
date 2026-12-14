import { useEffect, useState } from "react";

import { getAdminAccount } from "@/services/admin/client/getAdminAccount";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import type { AdminAccountOutcome, AdminQuizOwnerState } from "@/types/admin";

type AccountLoader = (
  accountId: string,
  signal: AbortSignal,
) => Promise<AdminAccountOutcome>;

const readAccount: AccountLoader = (accountId, signal) =>
  getAdminAccount(getAdminHttpClient(), accountId, signal);

// Who the author of a quiz is, for its review: nobody, or its account read
// by id (GET /v1/account/:id, ADMIN) for its name and e-mail. An account
// that cannot be read is named by its id. Nothing while the quiz is not
// read, or for a session that may not see accounts (`quiz` undefined).
export const useQuizOwner = (
  quiz: { ownerAccountId?: string } | undefined,
  load: AccountLoader = readAccount,
): AdminQuizOwnerState | undefined => {
  const accountId = quiz?.ownerAccountId;
  const [read, setRead] = useState<{
    accountId: string;
    state: AdminQuizOwnerState;
  }>();

  useEffect(() => {
    if (!accountId) return;

    const controller = new AbortController();

    load(accountId, controller.signal).then(
      (outcome) => {
        if (controller.signal.aborted) return;

        setRead({
          accountId,
          state:
            outcome.kind === "read"
              ? { kind: "account", account: outcome.account }
              : { kind: "unknown", accountId },
        });
      },
      () => {
        if (!controller.signal.aborted)
          setRead({ accountId, state: { kind: "unknown", accountId } });
      },
    );

    return () => controller.abort();
  }, [accountId, load]);

  if (!quiz) return undefined;
  if (!accountId) return { kind: "none" };

  return read?.accountId === accountId
    ? read.state
    : { kind: "loading", accountId };
};
