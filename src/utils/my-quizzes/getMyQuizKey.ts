import type { MyQuiz } from "@/types/my-quizzes";

// What tells the quizzes of the author's list apart: a copy of an account's
// quiz in this browser keeps the quiz's id, so the id alone does not.
export const getMyQuizKey = ({ source, id }: Pick<MyQuiz, "source" | "id">) =>
  `${source}-${id}`;
