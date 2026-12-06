import { MY_QUIZ_STATUS_ORDER } from "@/constants/my-quizzes";
import type { MyQuiz, MyQuizzesSort } from "@/types/my-quizzes";

const byChange = (a: MyQuiz, b: MyQuiz) =>
  b.changedAt.localeCompare(a.changedAt);

const byStatus = (a: MyQuiz, b: MyQuiz) =>
  MY_QUIZ_STATUS_ORDER.indexOf(a.status) -
    MY_QUIZ_STATUS_ORDER.indexOf(b.status) || byChange(a, b);

// Quizzes without a title go last: there is nothing to put them in order by.
const byTitle = (a: MyQuiz, b: MyQuiz) => {
  if (!a.title || !b.title) return Number(!a.title) - Number(!b.title);

  return a.title.localeCompare(b.title, "pl") || byChange(a, b);
};

const COMPARE: Record<MyQuizzesSort, (a: MyQuiz, b: MyQuiz) => number> = {
  status: byStatus,
  changed: byChange,
  title: byTitle,
};

// The quizzes in the chosen order, as a new list. Every order ends on the
// newest change, so two quizzes never swap places between renders.
export const sortMyQuizzes = (
  quizzes: readonly MyQuiz[],
  sort: MyQuizzesSort,
): MyQuiz[] => [...quizzes].sort(COMPARE[sort]);
