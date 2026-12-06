import type { AccountAuditEntry } from "@/types/admin";

export interface AdminAuditEntryProps {
  entry: AccountAuditEntry;
  accountId: string; // the account of the view
  names: Record<string, string>; // account id -> name, of those that could be read
  titles: Record<string, string>; // quiz id -> title, of those that could be read
}
