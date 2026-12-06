import { type AxiosInstance, HttpStatusCode } from "axios";

import { ACCOUNT_ENDPOINTS } from "@/constants/auth";
import { readAccount } from "@/services/auth/utils/account/readAccount";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import { toRequestFailure } from "@/services/auth/utils/error/toRequestFailure";
import type { AccountChanges, UpdateAccountOutcome } from "@/types/auth";

// Changes the name or the language of the signed-in account. The API answers
// with the account as it is now; a value its rules refuse answers 400 with
// the fields, and a session that ended answers 401.
export const updateAccount = async (
  http: AxiosInstance,
  changes: AccountChanges,
): Promise<UpdateAccountOutcome> => {
  let data: unknown;

  try {
    ({ data } = await http.patch<unknown>(
      ACCOUNT_ENDPOINTS.currentAccount,
      changes,
    ));
  } catch (error) {
    const failure = readAccountFailure(error);

    if (
      failure.kind === "reply" &&
      failure.status === HttpStatusCode.BadRequest
    )
      return { kind: "invalid", fields: failure.invalidFields };
    if (
      failure.kind === "reply" &&
      failure.status === HttpStatusCode.Unauthorized
    )
      return { kind: "signed-out" };

    return toRequestFailure(failure);
  }

  const account = readAccount(data);

  return account ? { kind: "done", account } : { kind: "failed" };
};
