import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { AccountMfaResetOutcome } from "@/types/admin";

// Turns two-step sign-in off on an account with the admin's reason
// (DELETE /v1/account/:id/mfa, the reason in the body). The API ends every
// session of the account and e-mails the person a link to set a password;
// it refuses (409) the admin's own account and an account without it.
export const resetAccountMfa = async (
  http: AxiosInstance,
  accountId: string,
  reason: string,
): Promise<AccountMfaResetOutcome> => {
  try {
    await http.delete(ADMIN_ENDPOINTS.accountMfa(accountId), {
      data: { reason },
    });
  } catch (error) {
    return toAdminFailure(error);
  }

  return { kind: "reset" };
};
