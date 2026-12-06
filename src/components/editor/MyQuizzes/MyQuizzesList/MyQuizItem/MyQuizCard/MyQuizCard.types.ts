import type { MyQuiz, MyQuizAction, MyQuizPreview } from "@/types/my-quizzes";

// What the card and the phone's row of a quiz both take.
export interface MyQuizCardProps {
  quiz: MyQuiz;
  preview?: MyQuizPreview; // none until it is read, or when it cannot be
  action?: MyQuizAction;
  isCopying?: boolean;
  onCopy: (quizId: string) => void;
}
