import type { MyQuizDraftCheck, MyQuizLayout } from "@/types/my-quizzes";

export interface MyQuizStripProps {
  title: string; // names the button
  check?: MyQuizDraftCheck; // what keeps the draft from a send
  note?: string; // the reviewer's words, when nothing does
  layout: MyQuizLayout;
  isCopying?: boolean; // the copy of an account's quiz is on its way
  isDisabled?: boolean;
  onOpen: () => void;
}
