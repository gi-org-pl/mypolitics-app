import { type AxiosInstance, HttpStatusCode } from "axios";

import { ACCOUNT_ENDPOINTS } from "@/constants/auth";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import type { AcceptTermsOutcome } from "@/types/auth";

// Records that the signed-in person accepted this version of the terms. A
// version that is not the current one answers 422, a session that has ended
// 401.
export const acceptTerms = async (
  http: AxiosInstance,
  termsVersion: string,
): Promise<AcceptTermsOutcome> => {
  try {
    await http.put<unknown>(ACCOUNT_ENDPOINTS.terms, { termsVersion });

    return { kind: "done" };
  } catch (error) {
    const failure = readAccountFailure(error);

    if (
      failure.kind === "reply" &&
      failure.status === HttpStatusCode.UnprocessableEntity
    )
      return {
        kind: "terms-outdated",
        currentTermsVersion: failure.currentTermsVersion,
      };
    if (
      failure.kind === "reply" &&
      failure.status === HttpStatusCode.Unauthorized
    )
      return { kind: "signed-out" };

    return { kind: "failed" };
  }
};
