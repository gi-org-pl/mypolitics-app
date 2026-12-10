import { ADMIN_ACTIVITY_PAGE_SIZE } from "@/constants/admin";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { listAccountSignIns } from "@/services/admin/client/listAccountSignIns";
import type { AccountSignIn } from "@/types/admin";

import { toAccountActivityState } from "./toAccountActivityState";
import { useAdminAccountActivity } from "./useAdminAccountActivity";

const readSignIns = async (
  accountId: string,
  page: number,
  signal: AbortSignal,
) =>
  toAccountActivityState<AccountSignIn>(
    await listAccountSignIns(
      getAdminHttpClient(),
      accountId,
      { page, pageSize: ADMIN_ACTIVITY_PAGE_SIZE },
      signal,
    ),
  );

// The sign-ins of an account, a page at a time.
export const useAdminAccountSignIns = (accountId: string) =>
  useAdminAccountActivity(accountId, readSignIns);
