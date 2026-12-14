import type { AdminFailure } from "@/types/admin";
import type { AccountSearch } from "@/utils/admin/quizzes/useOwnerSearch";

export interface AdminOwnerDialogProps {
  isSending: boolean;
  failure?: AdminFailure; // of the last try
  hasOwner?: boolean; // a quiz with an owner can also be left without one
  onConfirm: (accountId: string | null, reason: string) => void; // null: no owner
  onCancel: () => void;
  searchAccounts?: AccountSearch; // the API by default; stories and tests give their own
}
