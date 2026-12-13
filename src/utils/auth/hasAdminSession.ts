import type { Account } from "@/types/auth";

// Whether the session acts as an admin. The API gives the ADMIN role only to
// a session that started with Google; a password session acts with the
// account's other roles, so the same person can still write as a creator.
export const hasAdminSession = (
  account: Pick<Account, "roles" | "signedInWith">,
): boolean =>
  account.roles.includes("ADMIN") && account.signedInWith === "google";
