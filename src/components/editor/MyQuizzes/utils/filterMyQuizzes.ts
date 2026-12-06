import { MY_QUIZ_STATUS_FILTERS } from "@/constants/my-quizzes";
import type { MyQuiz, MyQuizzesFilter } from "@/types/my-quizzes";

// The quizzes a filter lets through, in their order.
export const filterMyQuizzes = (
  quizzes: readonly MyQuiz[],
  filter: MyQuizzesFilter,
): MyQuiz[] =>
  filter === "all"
    ? [...quizzes]
    : quizzes.filter((quiz) => MY_QUIZ_STATUS_FILTERS[quiz.status] === filter);
