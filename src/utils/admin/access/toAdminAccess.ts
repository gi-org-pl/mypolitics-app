import type { AdminAccess } from "@/types/admin";
import type { Account } from "@/types/auth";

import { canModerate } from "./canModerate";

// What the session allows in the panel: nothing without one, nothing without
// the ADMIN or the REVIEWER role, and the roles count only in a session that
// started with Google - the API withholds them from a password session.
export const toAdminAccess = (account: Account | null): AdminAccess => {
  if (!account) return { status: "signed-out" };
  if (!canModerate(account.roles)) return { status: "forbidden" };
  if (account.signedInWith !== "google") return { status: "google-required" };

  return { status: "granted", account };
};
