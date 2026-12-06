import type { ReactNode, Ref } from "react";

export interface QuizLearnStageProps {
  label: string; // what the illustration shows, for assistive technology
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}
