import type {
  MyQuiz,
  MyQuizFailure,
  MyQuizHandlers,
  MyQuizLayout,
  MyQuizPreview,
  MyQuizTaskKind,
} from "@/types/my-quizzes";

export interface MyQuizItemProps {
  quiz: MyQuiz;
  layout: MyQuizLayout;
  busy?: MyQuizTaskKind; // the task running on this quiz
  failure?: MyQuizFailure; // the last task on this quiz did not work
  loadPreview: (quiz: MyQuiz) => Promise<MyQuizPreview | undefined>;
  handlers: MyQuizHandlers;
  onDismissFailure: () => void;
}
