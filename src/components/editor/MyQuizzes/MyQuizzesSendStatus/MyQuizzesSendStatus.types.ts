import type { MyQuizzesSendProgress } from "@/types/my-quizzes";

export interface MyQuizzesSendStatusProps {
  isOpen: boolean;
  chosenCount: number;
  total: number; // the quizzes that can be sent
  progress?: MyQuizzesSendProgress;
  sent?: { count: number; total: number }; // of the batch that has ended
}
