import type { ReactNode, RefObject } from "react";

export interface QuizFilterPopoverProps {
  id: string;
  label: string; // the name of the panel, passed translated
  buttonRef: RefObject<HTMLButtonElement | null>; // the button that opened it
  onClose: () => void;
  children: ReactNode;
}
