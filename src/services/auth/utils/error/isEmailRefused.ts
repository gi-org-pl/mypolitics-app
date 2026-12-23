import { HttpStatusCode } from "axios";

import type { AccountFailure } from "@/types/auth";

// Whether the API refused a request because it does not take the address for
// one: its check is stricter than the one of the forms.
export const isEmailRefused = (failure: AccountFailure): boolean =>
  failure.kind === "reply" &&
  failure.status === HttpStatusCode.BadRequest &&
  failure.invalidFields.includes("email");
