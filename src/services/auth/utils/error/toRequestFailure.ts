import { HttpStatusCode } from "axios";

import type { AccountFailure, AccountRequestFailure } from "@/types/auth";

// The outcome of a failure no call has an answer of its own for: too many
// requests, with how long to wait when the API says it, or a failure.
export const toRequestFailure = (
  failure: AccountFailure,
): AccountRequestFailure => {
  if (
    failure.kind === "reply" &&
    failure.status === HttpStatusCode.TooManyRequests
  )
    return {
      kind: "rate-limited",
      retryAfterSeconds: failure.retryAfterSeconds,
    };

  return { kind: "failed" };
};
