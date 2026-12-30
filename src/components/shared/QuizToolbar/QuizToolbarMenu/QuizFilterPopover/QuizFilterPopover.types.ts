import type { ReactNode, RefObject } from "react";

export interface QuizFilterPopoverProps {
  id: string;
  label: string; // the name of the panel, passed translated
  isStartOnTablet?: boolean; // aligned to the left edge of the button below the xl breakpoint
  buttonRef: RefObject<HTMLButtonElement | null>; // the button that opened it
  onClose: () => void;
  children: ReactNode;
}
