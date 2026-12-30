import type { MyQuiz, MyQuizHandlers, MyQuizLayout } from "@/types/my-quizzes";

export interface MyQuizMenuProps {
  quiz: MyQuiz;
  layout: MyQuizLayout; // card: a menu under the button; row: a sheet from the bottom
  isBusy?: boolean; // a task on the quiz is running
  handlers: MyQuizHandlers;
}
