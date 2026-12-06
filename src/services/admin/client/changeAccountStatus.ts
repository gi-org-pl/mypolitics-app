import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { adminAccountSchema } from "@/services/admin/schemas/adminAccount";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { AccountStatus, AccountStatusOutcome } from "@/types/admin";

// Suspends or reinstates an account with the admin's reason
// (PUT /v1/account/:id/status) and reads the account as it is after. The
// API ends every session of the account and e-mails the person; it refuses
// (409) to suspend the admin's own account or the last active admin.
export const changeAccountStatus = async (
  http: AxiosInstance,
  accountId: string,
  status: AccountStatus,
  reason: string,
): Promise<AccountStatusOutcome> => {
  let data: unknown;

  try {
    ({ data } = await http.put<unknown>(
      ADMIN_ENDPOINTS.accountStatus(accountId),
      { status, reason },
    ));
  } catch (error) {
    return toAdminFailure(error);
  }

  const account = adminAccountSchema.safeParse(data);

  return account.success
    ? { kind: "changed", account: account.data }
    : { kind: "failed" };
};
