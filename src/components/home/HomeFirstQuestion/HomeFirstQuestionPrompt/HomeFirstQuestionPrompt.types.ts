import type { Ref } from "react";

export interface HomeFirstQuestionPromptProps {
  ref?: Ref<HTMLDivElement>; // the text the pattern behind it stays calm around
  quizName: string;
  questionCount: number; // how many questions the quiz has
  text: string; // the question
}
