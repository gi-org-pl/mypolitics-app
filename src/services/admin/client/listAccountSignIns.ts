import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { accountSignInPageSchema } from "@/services/admin/schemas/accountActivity";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { AccountActivityOutcome, AccountSignIn } from "@/types/admin";

// A page of the sign-ins of an account of the last 90 days, newest first
// (GET /v1/account/:id/sign-ins, ADMIN). The API records the method and
// the time of a sign-in, nothing else.
export const listAccountSignIns = async (
  http: AxiosInstance,
  accountId: string,
  { page, pageSize }: { page: number; pageSize: number },
  signal?: AbortSignal,
): Promise<AccountActivityOutcome<AccountSignIn>> => {
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(
      ADMIN_ENDPOINTS.accountSignIns(accountId),
      { params: { page, pageSize }, signal },
    ));
  } catch (error) {
    return toAdminFailure(error);
  }

  const signIns = accountSignInPageSchema.safeParse(data);

  return signIns.success
    ? { kind: "listed", page: signIns.data }
    : { kind: "failed" };
};
