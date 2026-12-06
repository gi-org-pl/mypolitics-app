import type { AdminFailure, AdminQuizMove } from "@/types/admin";

export interface AdminQuizMoveDialogProps {
  move: AdminQuizMove; // the dialog is open for this move
  isSending: boolean;
  failure?: AdminFailure; // of the last try
  onConfirm: (reason: string) => void;
  onCancel: () => void;
}
