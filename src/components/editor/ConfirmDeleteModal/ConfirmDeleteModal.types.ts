import type { ReactNode } from "react";

export interface ConfirmDeleteModalProps {
  isOpen: boolean;
  title: ReactNode; // what is deleted, asked as a question
  description?: ReactNode; // the place's own words: what goes with it, what stays, counts
  onConfirm: () => void; // the knob reached the end
  onCancel: () => void;
}
