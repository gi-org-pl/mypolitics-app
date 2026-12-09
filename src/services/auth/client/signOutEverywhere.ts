import { type AxiosInstance, HttpStatusCode } from "axios";

import { ACCOUNT_ENDPOINTS } from "@/constants/auth";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import { toRequestFailure } from "@/services/auth/utils/error/toRequestFailure";
import type { SignOutEverywhereOutcome } from "@/types/auth";

// Ends every session of the signed-in account; the API clears the cookie of
// this browser too. A session that had already ended answers 401.
export const signOutEverywhere = async (
  http: AxiosInstance,
): Promise<SignOutEverywhereOutcome> => {
  try {
    await http.delete<unknown>(ACCOUNT_ENDPOINTS.sessions);

    return { kind: "done" };
  } catch (error) {
    const failure = readAccountFailure(error);

    if (
      failure.kind === "reply" &&
      failure.status === HttpStatusCode.Unauthorized
    )
      return { kind: "signed-out" };

    return toRequestFailure(failure);
  }
};
