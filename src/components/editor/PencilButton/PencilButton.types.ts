import type { ReactNode } from "react";

export interface PencilButtonProps {
  children: ReactNode; // its name, which says what it edits
  onClick: () => void;
}
