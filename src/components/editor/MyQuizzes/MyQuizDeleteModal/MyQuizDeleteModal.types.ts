import type { MyQuiz } from "@/types/my-quizzes";

export interface MyQuizDeleteModalProps {
  quiz?: MyQuiz; // the draft the author asked to delete
  isSignedOut?: boolean; // no account to delete the draft's copy from
  onConfirm: () => void;
  onCancel: () => void;
}
