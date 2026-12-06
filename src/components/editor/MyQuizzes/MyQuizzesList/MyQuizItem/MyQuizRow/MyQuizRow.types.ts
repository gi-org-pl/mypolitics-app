import type {
  MyQuiz,
  MyQuizAction,
  MyQuizHandlers,
  MyQuizPreview,
  MyQuizTaskKind,
} from "@/types/my-quizzes";

export interface MyQuizRowProps {
  quiz: MyQuiz;
  preview?: MyQuizPreview; // none until it is read, or when it cannot be
  action?: MyQuizAction;
  busy?: MyQuizTaskKind; // the task running on this quiz
  handlers: MyQuizHandlers;
}
