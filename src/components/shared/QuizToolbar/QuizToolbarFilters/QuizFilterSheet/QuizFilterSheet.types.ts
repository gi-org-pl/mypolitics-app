import type { ReactNode } from "react";

export interface QuizFilterSheetProps {
  id: string;
  onClose: () => void;
  children: ReactNode;
}
