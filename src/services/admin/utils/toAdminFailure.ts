import { HttpStatusCode } from "axios";

import { GOOGLE_SIGN_IN_REQUIRED_REASON } from "@/constants/admin";
import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import type { AdminFailure } from "@/types/admin";

// What a failed request of the panel means for the view: the status of the
// answer and the API's reason. Nothing of the request itself is read.
export const toAdminFailure = (error: unknown): AdminFailure => {
  const failure = readAccountFailure(error);

  if (failure.kind === "no-reply") return { kind: "failed" };

  switch (failure.status) {
    case HttpStatusCode.Unauthorized:
      return { kind: "signed-out" };
    case HttpStatusCode.Forbidden:
      return failure.reason === GOOGLE_SIGN_IN_REQUIRED_REASON
        ? { kind: "google-required" }
        : { kind: "forbidden" };
    case HttpStatusCode.NotFound:
      return { kind: "not-found" };
    case HttpStatusCode.Conflict:
      return { kind: "conflict", message: failure.message };
    case HttpStatusCode.BadRequest:
    case HttpStatusCode.UnprocessableEntity:
      return { kind: "invalid", fields: failure.invalidFields };
    default:
      return { kind: "failed" };
  }
};
