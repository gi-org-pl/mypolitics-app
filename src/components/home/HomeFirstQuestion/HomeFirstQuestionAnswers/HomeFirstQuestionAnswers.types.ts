import type { HomeFirstQuestionAnswer } from "@/types/home";

export interface HomeFirstQuestionAnswersProps {
  label: string; // the question: the name of the group
  answers: readonly HomeFirstQuestionAnswer[];
  onAnswer: (answerId: string) => void; // once the press of the answer has played
}
