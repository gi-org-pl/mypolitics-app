import { type AxiosInstance, HttpStatusCode } from "axios";

import { ACCOUNT_ENDPOINTS } from "@/constants/auth";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import { toRequestFailure } from "@/services/auth/utils/error/toRequestFailure";
import type { RegisterOutcome, Registration } from "@/types/auth";

const CAPTCHA_FAILED_REASON = "captcha_failed";

// Registers an account with an address and a password. The API accepts every
// valid registration (202), also for an address that has an account, whose
// owner then gets an e-mail; so the outcome never says whether one exists.
// The captcha token is sent only when the page has one.
export const registerAccount = async (
  http: AxiosInstance,
  { captchaToken, ...registration }: Registration,
): Promise<RegisterOutcome> => {
  try {
    await http.post<unknown>(ACCOUNT_ENDPOINTS.register, {
      ...registration,
      name: registration.name.trim(),
      email: registration.email.trim(),
      ...(captchaToken && { captchaToken }),
    });

    return { kind: "accepted" };
  } catch (error) {
    const failure = readAccountFailure(error);

    if (failure.kind === "no-reply") return { kind: "failed" };

    if (failure.status === HttpStatusCode.BadRequest)
      return { kind: "invalid", fields: failure.invalidFields };

    if (failure.status === HttpStatusCode.UnprocessableEntity)
      return {
        kind: "terms-outdated",
        currentTermsVersion: failure.currentTermsVersion,
      };

    if (failure.status === HttpStatusCode.Forbidden)
      return failure.reason === CAPTCHA_FAILED_REASON
        ? { kind: "captcha-failed" }
        : { kind: "failed" };

    if (failure.status === HttpStatusCode.ServiceUnavailable)
      return { kind: "captcha-unavailable" };

    return toRequestFailure(failure);
  }
};
