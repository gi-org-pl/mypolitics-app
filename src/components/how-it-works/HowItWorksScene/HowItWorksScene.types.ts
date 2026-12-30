import type { ReactNode } from "react";

export interface HowItWorksSceneProps {
  headingId: string; // a control of the scene is named by its heading
  title: ReactNode;
  sentence: ReactNode;
  control?: ReactNode; // what the reader moves, under the sentence
  children: ReactNode; // the picture
}
