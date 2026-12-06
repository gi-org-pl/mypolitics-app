import type { AdminFailure } from "@/types/admin";
import type { AccountSearch } from "@/utils/admin/quizzes/useOwnerSearch";

export interface AdminOwnerDialogProps {
  isSending: boolean;
  failure?: AdminFailure; // of the last try
  onConfirm: (accountId: string, reason: string) => void;
  onCancel: () => void;
  searchAccounts?: AccountSearch; // the API by default; stories and tests give their own
}
