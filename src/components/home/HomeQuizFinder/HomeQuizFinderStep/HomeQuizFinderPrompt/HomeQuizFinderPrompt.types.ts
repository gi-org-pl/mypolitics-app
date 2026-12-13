import type { Ref } from "react";

export interface HomeQuizFinderPromptProps {
  ref?: Ref<HTMLDivElement>; // the text the picture behind stays calm around
  position: number; // of the question, from 1
  count: number; // of the questions
  text: string; // the question, translated
  onBack: () => void;
}
