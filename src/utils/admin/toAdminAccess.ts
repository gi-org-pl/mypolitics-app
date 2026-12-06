import type { AdminAccess } from "@/types/admin";
import type { Account } from "@/types/auth";

// What the session allows in the panel: nothing without one, nothing without
// the ADMIN role, and the role counts only in a session that started with
// Google - the API withholds it from a password session.
export const toAdminAccess = (account: Account | null): AdminAccess => {
  if (!account) return { status: "signed-out" };
  if (!account.roles.includes("ADMIN")) return { status: "forbidden" };
  if (account.signedInWith !== "google") return { status: "google-required" };

  return { status: "granted", account };
};
