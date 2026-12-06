import type { AccountAuditEntry } from "@/types/admin";

// The other account an entry was about, when the history should name it:
// the account suspended, reinstated or reset by the account of the view, or
// the one it gave a quiz to. Steps on a quiz's status are about the quiz,
// not its author, so they name none; nor does an entry about the account of
// the view itself.
export const toAuditTarget = (
  { action, targetAccountId }: AccountAuditEntry,
  accountId: string,
): string | undefined =>
  targetAccountId &&
  targetAccountId !== accountId &&
  action !== "SURVEY_APPROVED" &&
  action !== "SURVEY_RETURNED_TO_DRAFT" &&
  action !== "ROLES_CHANGED"
    ? targetAccountId
    : undefined;
