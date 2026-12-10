import type { ReactNode } from "react";

export interface EditorLandingClosingProps {
  line: ReactNode;
  slug: string; // seeds the band's picture
  colors: readonly (string | undefined)[]; // the lead example's colours
}
