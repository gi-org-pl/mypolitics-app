import type { RefObject } from "react";

export interface MyQuizzesHeaderProps {
  titleRef?: RefObject<HTMLHeadingElement | null>;
  count?: number; // the author's quizzes; none while they are read
  isImporting: boolean; // quiz files are being read
  onImport: (files: File[]) => void;
}
