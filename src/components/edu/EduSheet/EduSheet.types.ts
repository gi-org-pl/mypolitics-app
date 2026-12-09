import type { ReactNode } from "react";

export interface EduSheetProps {
  tag: ReactNode; // what the preview is, in its corner
  title: ReactNode;
  children: ReactNode; // the material's own text
}
