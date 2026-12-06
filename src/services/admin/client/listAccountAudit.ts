import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { accountAuditPageSchema } from "@/services/admin/schemas/accountAuditEntry";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { AccountAuditOutcome } from "@/types/admin";

// A page of the history of an account, newest first
// (GET /v1/account/:id/audit, ADMIN): the entries where the account acted
// and those where it was acted on.
export const listAccountAudit = async (
  http: AxiosInstance,
  accountId: string,
  { page, pageSize }: { page: number; pageSize: number },
  signal?: AbortSignal,
): Promise<AccountAuditOutcome> => {
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(
      ADMIN_ENDPOINTS.accountAudit(accountId),
      { params: { page, pageSize }, signal },
    ));
  } catch (error) {
    return toAdminFailure(error);
  }

  const audit = accountAuditPageSchema.safeParse(data);

  return audit.success
    ? { kind: "listed", page: audit.data }
    : { kind: "failed" };
};
