import type { AccountAuditEntry, AccountSuspension } from "@/types/admin";

// The last suspension of an account in entries of its history, newest
// first: the reason and the moment of the first suspension of this account
// (not one it did to another account). None when the entries have none.
export const toAccountSuspension = (
  entries: AccountAuditEntry[],
  accountId: string,
): AccountSuspension | undefined => {
  const entry = entries.find(
    ({ action, targetAccountId }) =>
      action === "SUSPENDED" && targetAccountId === accountId,
  );

  return entry && { reason: entry.reason, createdAt: entry.createdAt };
};
