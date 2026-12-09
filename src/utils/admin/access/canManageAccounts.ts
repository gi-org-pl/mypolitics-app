import type { Account } from "@/types/auth";

// Whether the moderator may see and act on accounts - the accounts part of
// the panel and the author of a quiz: the API leaves them to admins. Nobody
// signed in may not.
export const canManageAccounts = (account?: Account): boolean =>
  account?.roles.includes("ADMIN") ?? false;
