import type { MyQuizAction, MyQuizLayout } from "@/types/my-quizzes";

export interface MyQuizTitleProps {
  id: string; // names the card or row
  title?: string; // none: "Bez tytułu", dimmed
  action?: MyQuizAction; // none: the title is plain text
  isCopying?: boolean; // the copy of the action is on its way
  onCopy: (quizId: string) => void;
  layout: MyQuizLayout;
}
