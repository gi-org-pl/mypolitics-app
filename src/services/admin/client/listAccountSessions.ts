import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { accountSessionPageSchema } from "@/services/admin/schemas/accountActivity";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { AccountActivityOutcome, AccountSession } from "@/types/admin";

// A page of the sessions of an account that have not expired, newest first
// (GET /v1/account/:id/sessions, ADMIN). A session older than the record
// of its start has no start and comes last.
export const listAccountSessions = async (
  http: AxiosInstance,
  accountId: string,
  { page, pageSize }: { page: number; pageSize: number },
  signal?: AbortSignal,
): Promise<AccountActivityOutcome<AccountSession>> => {
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(
      ADMIN_ENDPOINTS.accountSessions(accountId),
      { params: { page, pageSize }, signal },
    ));
  } catch (error) {
    return toAdminFailure(error);
  }

  const sessions = accountSessionPageSchema.safeParse(data);

  return sessions.success
    ? { kind: "listed", page: sessions.data }
    : { kind: "failed" };
};
