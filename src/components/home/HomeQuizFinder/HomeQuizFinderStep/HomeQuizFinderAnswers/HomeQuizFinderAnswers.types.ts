import type { QuizFinderAnswer } from "@/types/quiz-finder";

export interface HomeQuizFinderAnswersProps {
  label: string; // the question: the name of the group
  answers: readonly QuizFinderAnswer[];
  chosenId?: string; // the answer chosen before, marked; absent: none yet
  isFocusedOnMount?: boolean; // the chosen answer, or the first, takes the focus when the group appears
  onAnswer: (answerId: string) => void; // once the press of the answer has played
}
