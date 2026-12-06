import type { ReactNode } from "react";

export interface StartCopyPartRowProps {
  name: string;
  count?: number; // how many the source has; none for the description
  isChecked: boolean;
  onToggle: () => void;
  children?: ReactNode; // drawn under the row, indented to its name
}
