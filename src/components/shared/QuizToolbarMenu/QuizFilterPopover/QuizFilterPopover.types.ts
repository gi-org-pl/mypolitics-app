import type { ReactNode, RefObject } from "react";

// Which edge of the button the panel is aligned to: always the left one, or
// the left one below the xl breakpoint and the right one from there up.
export type QuizFilterPopoverAlign = "start" | "start-on-tablet";

export interface QuizFilterPopoverProps {
  id: string;
  label: string; // the name of the panel, passed translated
  align?: QuizFilterPopoverAlign; // the right edge at every width when left out
  buttonRef: RefObject<HTMLButtonElement | null>; // the button that opened it
  onClose: () => void;
  children: ReactNode;
}
