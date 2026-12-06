import type { MyQuiz, MyQuizHandlers, MyQuizLayout } from "@/types/my-quizzes";

export interface MyQuizMenuProps {
  quiz: MyQuiz;
  layout: MyQuizLayout; // card: a menu under the button; row: a sheet from the bottom
  isBusy?: boolean; // a task on the quiz is running
  handlers: MyQuizHandlers;
}

// One thing the menu offers: a link, or a button.
export interface MyQuizMenuItem {
  key: string;
  icon: string; // the address of its icon
  label: string;
  to?: string;
  isDanger?: boolean; // it deletes: drawn in red
  onSelect?: () => void;
}
