import type { AccountAuditEntry } from "@/types/admin";

export interface AdminAuditWhatProps {
  entry: AccountAuditEntry;
  titles: Record<string, string>; // quiz id -> title, of those that could be read
}
