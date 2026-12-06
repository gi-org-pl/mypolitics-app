import type { ReactNode } from "react";

export interface AdminReasonModalProps {
  isOpen: boolean;
  title: ReactNode; // the step, asked as a question
  description?: ReactNode; // what follows from it
  label: string; // the name of the field
  reason: string;
  onReasonChange: (reason: string) => void;
  confirmLabel: string;
  isSending: boolean;
  failure?: string; // why the last try failed
  onConfirm: () => void;
  onCancel: () => void;
}
