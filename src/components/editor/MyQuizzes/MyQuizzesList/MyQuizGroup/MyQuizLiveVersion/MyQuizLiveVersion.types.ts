import type { MyQuizStatus } from "@/types/my-quizzes";

export interface MyQuizLiveVersionProps {
  status: MyQuizStatus;
  number: number; // from the oldest version, which is 1
}
