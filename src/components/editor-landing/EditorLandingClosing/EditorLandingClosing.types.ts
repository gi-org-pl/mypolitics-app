import type { MouseEvent, ReactNode } from "react";

export interface EditorLandingClosingProps {
  line: ReactNode;
  slug: string; // seeds the band's picture
  colors: readonly (string | undefined)[]; // the lead example's colours
  onStart: (event: MouseEvent<HTMLAnchorElement>) => void; // a press of the start, which leads to the editor's new quiz
}
