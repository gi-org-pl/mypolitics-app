import type { AccountStatus, AdminAccountDialog } from "@/types/admin";

export interface AdminAccountActionsProps {
  status: AccountStatus;
  mfaEnabled: boolean;
  isOwn: boolean; // the admin's own account: every step is held
  onOpen: (dialog: AdminAccountDialog) => void;
}
