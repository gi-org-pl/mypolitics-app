import type { MyQuizLayout, MyQuizStatus as Status } from "@/types/my-quizzes";

export interface MyQuizStatusProps {
  status: Status;
  isOnDevice: boolean; // a draft of this browser, not of the account
  layout: MyQuizLayout; // card: white pills on the picture; row: a line of text
}
