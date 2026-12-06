import type { AxiosInstance } from "axios";

import type { Account } from "@/types/auth";

import { getCurrentAccount } from "./getCurrentAccount";

// After the API has set the session cookie: the account it signed in to. A
// session that cannot be read right after it was made is a failure; the
// next read of the session finds it anyway.
export const readSignedInAccount = async (
  http: AxiosInstance,
): Promise<{ kind: "signed-in"; account: Account } | { kind: "failed" }> => {
  try {
    const account = await getCurrentAccount(http);

    return account ? { kind: "signed-in", account } : { kind: "failed" };
  } catch {
    return { kind: "failed" };
  }
};
