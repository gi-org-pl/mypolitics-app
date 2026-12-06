import { useMemo, useState } from "react";

import { MY_QUIZZES_FILTER_MIN_COUNT } from "@/constants/my-quizzes";
import type {
  MyQuiz,
  MyQuizzesFilter,
  MyQuizzesSort,
} from "@/types/my-quizzes";
import { sortMyQuizzes } from "@/utils/my-quizzes/sortMyQuizzes";

import { countMyQuizzes } from "./countMyQuizzes";
import { filterMyQuizzes } from "./filterMyQuizzes";

// The list as the author chose to see it: the status filter and the order.
// The filters exist from four quizzes on; a filter whose last quiz is gone
// (sent, deleted, approved meanwhile) falls back to all of them.
export const useMyQuizzesView = (quizzes: readonly MyQuiz[]) => {
  const [chosenFilter, setFilter] = useState<MyQuizzesFilter>("all");
  const [sort, setSort] = useState<MyQuizzesSort>("status");
  const counts = useMemo(() => countMyQuizzes(quizzes), [quizzes]);
  const hasFilters = quizzes.length >= MY_QUIZZES_FILTER_MIN_COUNT;
  const filter = hasFilters && counts[chosenFilter] > 0 ? chosenFilter : "all";
  const visible = useMemo(
    () => sortMyQuizzes(filterMyQuizzes(quizzes, filter), sort),
    [quizzes, filter, sort],
  );

  return {
    hasFilters,
    counts,
    filter,
    sort,
    visible,
    setFilter,
    setSort,
  };
};
