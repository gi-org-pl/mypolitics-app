import type { RefObject } from "react";

import type {
  MyQuiz,
  MyQuizBusy,
  MyQuizChoice,
  MyQuizFailure,
  MyQuizHandlers,
  MyQuizLayout,
  MyQuizPreview,
  MyQuizzesAccountState,
} from "@/types/my-quizzes";

export interface MyQuizzesListProps {
  listRef?: RefObject<HTMLUListElement | null>;
  quizzes: MyQuiz[]; // filtered and in order
  isLoading: boolean; // the drafts of this browser are not read yet
  isEmpty: boolean; // the author has no quiz at all
  account: MyQuizzesAccountState;
  layout: MyQuizLayout;
  busy?: MyQuizBusy; // the task running on one of the quizzes
  failures?: readonly MyQuizFailure[]; // the tasks that did not work; a quiz shows its first
  getChoice?: (quiz: MyQuiz) => MyQuizChoice; // while quizzes are chosen for review
  loadPreview: (quiz: MyQuiz) => Promise<MyQuizPreview | undefined>;
  handlers: MyQuizHandlers;
  onDismissFailure: (failure: MyQuizFailure) => void;
  onRetry: () => void;
}
