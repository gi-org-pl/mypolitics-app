import type { AdminAccount } from "@/types/admin";

export interface AdminOwnerOptionProps {
  account: AdminAccount;
  isSelected: boolean;
  onSelect: () => void;
}
