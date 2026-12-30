import type { AdminAccount } from "@/types/admin";

export interface AdminQuizOwnerNameProps {
  account?: Pick<AdminAccount, "email" | "name">; // none while it is read
}
