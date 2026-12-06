import type { MyQuiz } from "@/types/my-quizzes";

export interface MyQuizDeleteModalProps {
  quiz?: MyQuiz; // the draft the author asked to delete
  onConfirm: () => void;
  onCancel: () => void;
}
