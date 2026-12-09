import type { ReactNode } from "react";

export interface StartAiPreviewPartProps {
  name: string; // what the part is: "Orientacje", "Pytania", "Wyniki"
  isEmpty: boolean; // the quiz has none: a dash stands in place of the list
  more?: string; // how many more there are than shown, in words
  children: ReactNode; // the list
}
