import type { Ref } from "react";

import type { QuizOptionIcon } from "@/types/quiz-filters";

export interface QuizFinderPromptProps {
  ref?: Ref<HTMLDivElement>; // the text the picture behind stays calm around
  position: number; // of the question, from 1
  count: number; // of the questions
  text: string; // the question, translated
  icons: readonly QuizOptionIcon[]; // the pictures of its answers, which show what it asks about
  onBack: () => void;
}
