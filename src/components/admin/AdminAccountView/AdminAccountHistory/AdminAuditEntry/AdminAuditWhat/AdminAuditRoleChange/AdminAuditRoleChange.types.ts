import type { AccountRole } from "@/types/admin";

export interface AdminAuditRoleChangeProps {
  // the roles before and after; none: the history could not tell them
  roles?: { previous: AccountRole[]; next: AccountRole[] };
}
