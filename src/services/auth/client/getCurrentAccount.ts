import { type AxiosInstance, HttpStatusCode } from "axios";

import { ACCOUNT_ENDPOINTS } from "@/constants/auth";
import { readAccount } from "@/services/auth/utils/account/readAccount";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import type { Account } from "@/types/auth";

// Statuses that mean "no session": none was sent or it ended (401), or the
// API has accounts switched off (404).
const SIGNED_OUT_STATUSES: number[] = [
  HttpStatusCode.Unauthorized,
  HttpStatusCode.NotFound,
];

// The account of the session, or null without one. Rejects when the API
// cannot be reached, fails, or answers what cannot be read.
export const getCurrentAccount = async (
  http: AxiosInstance,
): Promise<Account | null> => {
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(ACCOUNT_ENDPOINTS.currentAccount));
  } catch (error) {
    const failure = readAccountFailure(error);

    if (
      failure.kind === "reply" &&
      SIGNED_OUT_STATUSES.includes(failure.status)
    )
      return null;

    throw new Error("The session could not be read", { cause: failure });
  }

  const account = readAccount(data);

  if (!account) throw new Error("The account could not be read");

  return account;
};
