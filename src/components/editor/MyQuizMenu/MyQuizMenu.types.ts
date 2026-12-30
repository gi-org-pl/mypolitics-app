import type { MyQuiz, MyQuizHandlers, MyQuizLayout } from "@/types/my-quizzes";

export interface MyQuizMenuProps {
  quiz: MyQuiz;
  title?: string; // names the menu where the quiz's own title would not tell it apart
  layout: MyQuizLayout; // card: a menu under the button; row: a sheet from the bottom
  isBusy?: boolean; // a task on the quiz is running
  handlers: MyQuizHandlers;
}
