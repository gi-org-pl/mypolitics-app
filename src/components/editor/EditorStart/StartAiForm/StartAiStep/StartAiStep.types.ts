import type { ReactNode } from "react";

export interface StartAiStepProps {
  number: number; // from 1
  title: ReactNode;
  headingId: string; // for what the heading names: a choice, a text box
  children: ReactNode;
}
