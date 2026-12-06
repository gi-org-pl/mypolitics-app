import type { MyQuiz, MyQuizLayout, MyQuizPreview } from "@/types/my-quizzes";

export interface MyQuizItemProps {
  quiz: MyQuiz;
  layout: MyQuizLayout;
  isCopying?: boolean; // this quiz is being copied into this browser
  loadPreview: (quiz: MyQuiz) => Promise<MyQuizPreview | undefined>;
  onCopy: (quizId: string) => void;
}
