import type { ReactNode } from "react";

export interface EditorLandingStepProps {
  number: number;
  title: ReactNode;
  text: ReactNode;
  note?: ReactNode; // a smaller line under the text
  children: ReactNode; // the real piece of the editor the step shows
}
