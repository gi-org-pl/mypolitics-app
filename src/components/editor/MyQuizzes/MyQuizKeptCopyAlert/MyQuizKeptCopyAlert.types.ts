import type { MyQuizKeptCopy } from "@/types/my-quizzes";

export interface MyQuizKeptCopyAlertProps {
  keptCopy: MyQuizKeptCopy;
  onDismiss: () => void;
}
