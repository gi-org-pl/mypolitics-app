import { useCallback, useEffect, useState } from "react";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { getCurrentAccount } from "@/services/auth/client/getCurrentAccount";
import type { AdminAccess, AdminRefusal } from "@/types/admin";
import type { Account } from "@/types/auth";

import { toAdminAccess } from "./toAdminAccess";

const readSession = () => getCurrentAccount(getAdminHttpClient());

// Whether the person may use the panel, read from the session of the API
// (GET /v1/account/me) once per visit and per retry. A session that cannot
// be read is a failure with a retry, never a refusal. A later request of the
// panel that the API refuses - the session ended, the admin role was taken
// away, Google is needed - changes the access as if the session had been
// read so (`refuse`).
export const useAdminAccess = (
  load: () => Promise<Account | null> = readSession,
): {
  access: AdminAccess;
  retry: () => void;
  refuse: (refusal: AdminRefusal) => void;
} => {
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<{ attempt: number; access: AdminAccess }>();

  useEffect(() => {
    let isCurrent = true;

    load().then(
      (account) => {
        if (isCurrent) setRead({ attempt, access: toAdminAccess(account) });
      },
      () => {
        if (isCurrent) setRead({ attempt, access: { status: "failed" } });
      },
    );

    return () => {
      isCurrent = false;
    };
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  const refuse = useCallback(
    (refusal: AdminRefusal) =>
      setRead({ attempt, access: { status: refusal } }),
    [attempt],
  );

  return {
    access: read?.attempt === attempt ? read.access : { status: "loading" },
    retry,
    refuse,
  };
};
