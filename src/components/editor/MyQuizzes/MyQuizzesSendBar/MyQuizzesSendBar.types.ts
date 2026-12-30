import type {
  MyQuizzesSendProgress,
  MyQuizzesSendStop,
} from "@/types/my-quizzes";

export interface MyQuizzesSendBarProps {
  chosenCount: number;
  isAllChosen?: boolean; // none when there is nothing to tick together
  isDisabled: boolean; // a task runs on one of the quizzes
  progress?: MyQuizzesSendProgress; // of the batch being sent
  stop?: MyQuizzesSendStop; // why the batch ended before its last quiz
  onToggleAll: () => void;
  onCancel: () => void;
  onSend: () => void;
  onDismissStop: () => void;
}
