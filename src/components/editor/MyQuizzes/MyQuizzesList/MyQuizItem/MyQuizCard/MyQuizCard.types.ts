import type {
  MyQuiz,
  MyQuizAction,
  MyQuizChoice,
  MyQuizHandlers,
  MyQuizPreview,
  MyQuizTaskKind,
} from "@/types/my-quizzes";

// What the card and the phone's row of a quiz both take.
export interface MyQuizCardProps {
  quiz: MyQuiz;
  preview?: MyQuizPreview; // none until it is read, or when it cannot be
  action?: MyQuizAction;
  busy?: MyQuizTaskKind; // the task running on this quiz
  choice?: MyQuizChoice; // while quizzes are chosen for review, in place of the menu
  handlers: MyQuizHandlers;
}
