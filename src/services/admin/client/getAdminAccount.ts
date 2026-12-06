import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { adminAccountSchema } from "@/services/admin/schemas/adminAccount";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { AdminAccountOutcome } from "@/types/admin";

// One account as the admin endpoints describe it (GET /v1/account/:id,
// ADMIN). An account that is not there is not found.
export const getAdminAccount = async (
  http: AxiosInstance,
  accountId: string,
  signal?: AbortSignal,
): Promise<AdminAccountOutcome> => {
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(ADMIN_ENDPOINTS.account(accountId), {
      signal,
    }));
  } catch (error) {
    return toAdminFailure(error);
  }

  const account = adminAccountSchema.safeParse(data);

  return account.success
    ? { kind: "read", account: account.data }
    : { kind: "failed" };
};
