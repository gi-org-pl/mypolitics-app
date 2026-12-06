import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { adminAccountPageSchema } from "@/services/admin/schemas/adminAccount";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { AdminAccountQuery, AdminAccountsOutcome } from "@/types/admin";

// A page of accounts, newest first (GET /v1/account, ADMIN): the search
// matches the e-mail or the name, and status and role narrow it. Parts of
// the query that are empty are not sent.
export const listAdminAccounts = async (
  http: AxiosInstance,
  query: AdminAccountQuery,
  signal?: AbortSignal,
): Promise<AdminAccountsOutcome> => {
  const params = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== undefined && value !== "",
    ),
  );
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(ADMIN_ENDPOINTS.accounts, {
      params,
      signal,
    }));
  } catch (error) {
    return toAdminFailure(error);
  }

  const page = adminAccountPageSchema.safeParse(data);

  return page.success
    ? { kind: "listed", page: page.data }
    : { kind: "failed" };
};
