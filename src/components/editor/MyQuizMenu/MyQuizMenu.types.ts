import type { MyQuiz, MyQuizLayout } from "@/types/my-quizzes";

export interface MyQuizMenuProps {
  quiz: MyQuiz;
  layout: MyQuizLayout; // card: a menu under the button; row: a sheet from the bottom
  onCopy: (quizId: string) => void;
}

// One thing the menu offers: a link, or a button.
export interface MyQuizMenuItem {
  key: string;
  icon: string; // the address of its icon
  label: string;
  to?: string;
  onSelect?: () => void;
}
