import { type AxiosInstance, HttpStatusCode } from "axios";

import { ACCOUNT_ENDPOINTS } from "@/constants/auth";
import { mfaRequiredResponseSchema } from "@/services/auth/schemas/account";
import { isEmailRefused } from "@/services/auth/utils/error/isEmailRefused";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import { toRequestFailure } from "@/services/auth/utils/error/toRequestFailure";
import type { PasswordCredentials, PasswordSignInOutcome } from "@/types/auth";

import { readSignedInAccount } from "./readSignedInAccount";

// The reasons of a 403: the password was right, but the account cannot sign
// in yet or at all.
const FORBIDDEN_OUTCOMES: Partial<Record<string, PasswordSignInOutcome>> = {
  email_not_verified: { kind: "email-not-verified" },
  account_suspended: { kind: "suspended" },
};

// Signs in with an address and a password. The API sets the session cookie
// (204) or, for an account with two-factor sign-in, asks for a code (202).
export const signInWithPassword = async (
  http: AxiosInstance,
  { email, password }: PasswordCredentials,
): Promise<PasswordSignInOutcome> => {
  try {
    const { status, data } = await http.post<unknown>(
      ACCOUNT_ENDPOINTS.session,
      { email: email.trim(), password },
    );

    if (status !== HttpStatusCode.Accepted) return readSignedInAccount(http);

    const challenge = mfaRequiredResponseSchema.safeParse(data);

    return challenge.success
      ? { kind: "mfa-required", challenge: challenge.data.challenge }
      : { kind: "failed" };
  } catch (error) {
    const failure = readAccountFailure(error);

    if (failure.kind === "reply") {
      if (failure.status === HttpStatusCode.Unauthorized)
        return { kind: "invalid-credentials" };

      if (failure.status === HttpStatusCode.Forbidden)
        return FORBIDDEN_OUTCOMES[failure.reason ?? ""] ?? { kind: "failed" };
    }

    return isEmailRefused(failure)
      ? { kind: "invalid-email" }
      : toRequestFailure(failure);
  }
};
