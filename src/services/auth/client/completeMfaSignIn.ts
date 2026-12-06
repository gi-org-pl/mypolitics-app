import { type AxiosInstance, HttpStatusCode } from "axios";

import { ACCOUNT_ENDPOINTS } from "@/constants/auth";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import { toRequestFailure } from "@/services/auth/utils/error/toRequestFailure";
import type { MfaCode, MfaSignInOutcome } from "@/types/auth";

import { readSignedInAccount } from "./readSignedInAccount";

// The API answers both a wrong code and a challenge that is gone with 401;
// only its message tells them apart.
const EXPIRED_MESSAGE = /expired/i;

// Finishes a sign-in that asked for a code: the challenge of the first step
// with a code of the authenticator app or a recovery code. A code of the
// wrong shape is refused by the API's validation (400), which is the same
// for the person as a wrong code.
export const completeMfaSignIn = async (
  http: AxiosInstance,
  challenge: string,
  code: MfaCode,
): Promise<MfaSignInOutcome> => {
  try {
    await http.post<unknown>(ACCOUNT_ENDPOINTS.mfaSession, {
      challenge,
      ...("code" in code
        ? { code: code.code.trim() }
        : { recoveryCode: code.recoveryCode.trim() }),
    });

    return readSignedInAccount(http);
  } catch (error) {
    const failure = readAccountFailure(error);

    if (failure.kind === "reply") {
      if (failure.status === HttpStatusCode.Unauthorized)
        return EXPIRED_MESSAGE.test(failure.message ?? "")
          ? { kind: "expired" }
          : { kind: "invalid-code" };

      if (failure.status === HttpStatusCode.BadRequest)
        return { kind: "invalid-code" };
    }

    return toRequestFailure(failure);
  }
};
