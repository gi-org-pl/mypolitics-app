import type { AdminAccountDialog, AdminFailure } from "@/types/admin";

export interface AdminAccountDialogProps {
  step: AdminAccountDialog; // the dialog is open for this step
  isSending: boolean;
  failure?: AdminFailure; // of the last try
  onConfirm: (reason: string) => void;
  onCancel: () => void;
}
