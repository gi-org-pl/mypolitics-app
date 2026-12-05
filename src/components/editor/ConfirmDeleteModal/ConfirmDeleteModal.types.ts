import type { ReactNode } from "react";

export interface ConfirmDeleteModalProps {
  isOpen: boolean;
  title: ReactNode; // what is removed: "Usunąć oś „Transport”?"
  consequences?: readonly string[]; // where it is used, each removed with it
  onConfirm: () => void;
  onCancel: () => void;
}
