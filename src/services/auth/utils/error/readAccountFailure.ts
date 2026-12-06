import axios from "axios";

import { accountErrorResponseSchema } from "@/services/auth/schemas/accountError";
import type { AccountFailure } from "@/types/auth";

const toRetryAfterSeconds = (header: unknown): number | undefined => {
  if (typeof header !== "string" || !/^\d+$/.test(header.trim()))
    return undefined;

  return Number(header.trim());
};

// Reads what a failed request of the account endpoints says: the status, the
// API's reason and message, how long to wait after too many requests, the
// current terms version, and the fields a validation refused. The request
// itself is never read, so nothing it carried (a password, a token) can come
// out of here.
export const readAccountFailure = (error: unknown): AccountFailure => {
  if (!axios.isAxiosError(error) || !error.response)
    return { kind: "no-reply" };

  const { status, data, headers } = error.response;
  const body = accountErrorResponseSchema.safeParse(data ?? {});
  const content = body.success ? body.data : {};

  return {
    kind: "reply",
    status,
    reason: content.context?.reason,
    message: content.message,
    retryAfterSeconds: toRetryAfterSeconds(headers?.["retry-after"]),
    currentTermsVersion: content.context?.currentTermsVersion,
    invalidFields: Object.keys(content.violations ?? {}),
  };
};
