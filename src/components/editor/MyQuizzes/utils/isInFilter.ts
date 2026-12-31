import { MY_QUIZ_STATUS_FILTERS } from "@/constants/my-quizzes";
import type { MyQuiz, MyQuizzesFilter } from "@/types/my-quizzes";

// Whether a filter of the author's list lets a version of a quiz through.
export const isInFilter = (
  { status }: Pick<MyQuiz, "status">,
  filter: MyQuizzesFilter,
) => filter === "all" || MY_QUIZ_STATUS_FILTERS[status] === filter;
