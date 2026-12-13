import type { Ref } from "react";

import type { QuizFinderQuestion } from "@/types/quiz-finder";

export interface HomeQuizFinderStepProps {
  promptRef?: Ref<HTMLDivElement>; // the text the picture behind stays calm around
  question: QuizFinderQuestion;
  index: number; // of the question, from 0
  count: number; // of the questions
  chosenId?: string; // the answer chosen before; absent: none yet
  isFocusedOnMount?: boolean; // the answers take the focus when they appear
  onAnswer: (answerId: string) => void;
  onBack: () => void;
}
