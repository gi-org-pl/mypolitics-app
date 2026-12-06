import type {
  AccountSuspension,
  AdminAccount,
  AdminAccountDialog,
} from "@/types/admin";

export interface AdminAccountHeaderProps {
  account: AdminAccount;
  suspension?: AccountSuspension; // the last one, when the history tells it
  isOwn: boolean; // the admin's own account
  onOpen: (dialog: AdminAccountDialog) => void;
}
