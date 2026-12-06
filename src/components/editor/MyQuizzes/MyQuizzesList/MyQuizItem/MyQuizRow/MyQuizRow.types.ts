import type { MyQuiz, MyQuizAction, MyQuizPreview } from "@/types/my-quizzes";

export interface MyQuizRowProps {
  quiz: MyQuiz;
  preview?: MyQuizPreview; // none until it is read, or when it cannot be
  action?: MyQuizAction;
  isCopying?: boolean;
  onCopy: (quizId: string) => void;
}
