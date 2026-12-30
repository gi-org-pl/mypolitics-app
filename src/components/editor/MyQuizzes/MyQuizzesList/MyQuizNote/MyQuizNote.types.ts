import type { MyQuizLayout } from "@/types/my-quizzes";

export interface MyQuizNoteProps {
  note: string; // the reviewer's
  title: string; // the quiz's: names "Popraw"
  layout: MyQuizLayout;
  isCopying?: boolean;
  onFix?: () => void; // none: no "Popraw"
}
