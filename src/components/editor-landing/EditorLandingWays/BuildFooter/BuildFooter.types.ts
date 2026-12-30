import type { MouseEvent } from "react";

export interface BuildFooterProps {
  missing: number; // how many pieces the quiz still needs
  isSent: boolean;
  onSend: () => void;
  onStart: (event: MouseEvent<HTMLAnchorElement>) => void;
}
