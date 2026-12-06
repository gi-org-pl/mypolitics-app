import type {
  MyQuiz,
  MyQuizLayout,
  MyQuizPreview,
  MyQuizzesAccountState,
} from "@/types/my-quizzes";

export interface MyQuizzesListProps {
  quizzes: MyQuiz[]; // filtered and in order
  isLoading: boolean; // the drafts of this browser are not read yet
  isEmpty: boolean; // the author has no quiz at all
  account: MyQuizzesAccountState;
  layout: MyQuizLayout;
  copyingId?: string; // the quiz being copied into this browser
  loadPreview: (quiz: MyQuiz) => Promise<MyQuizPreview | undefined>;
  onCopy: (quizId: string) => void;
  onRetry: () => void;
}
