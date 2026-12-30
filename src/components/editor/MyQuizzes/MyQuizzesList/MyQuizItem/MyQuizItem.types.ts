import type {
  MyQuiz,
  MyQuizChoice,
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
  choice?: MyQuizChoice; // while quizzes are chosen for review
  loadPreview: (quiz: MyQuiz) => Promise<MyQuizPreview | undefined>;
  handlers: MyQuizHandlers;
  onDismissFailure: (failure: MyQuizFailure) => void;
}
