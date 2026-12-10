import { ADMIN_ACTIVITY_PAGE_SIZE } from "@/constants/admin";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { listAccountSessions } from "@/services/admin/client/listAccountSessions";
import type { AccountSession } from "@/types/admin";

import { toAccountActivityState } from "./toAccountActivityState";
import { useAdminAccountActivity } from "./useAdminAccountActivity";

const readSessions = async (
  accountId: string,
  page: number,
  signal: AbortSignal,
) =>
  toAccountActivityState<AccountSession>(
    await listAccountSessions(
      getAdminHttpClient(),
      accountId,
      { page, pageSize: ADMIN_ACTIVITY_PAGE_SIZE },
      signal,
    ),
  );

// The sessions of an account that have not expired, a page at a time.
export const useAdminAccountSessions = (accountId: string) =>
  useAdminAccountActivity(accountId, readSessions);
