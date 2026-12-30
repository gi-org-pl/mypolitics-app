import {
  ADMIN_QUIZ_SOLVES_SORTS,
  ADMIN_QUIZ_SORT_OPTIONS,
} from "@/constants/admin-quizzes";
import type { QuizFilterOption } from "@/constants/quiz-filters";
import type { AdminQuizSort } from "@/types/admin-quizzes";

// The orders of the list; those by solves only when the solves are known.
export const listAdminQuizSortOptions = (
  hasSolves: boolean,
): readonly QuizFilterOption<AdminQuizSort>[] =>
  hasSolves
    ? ADMIN_QUIZ_SORT_OPTIONS
    : ADMIN_QUIZ_SORT_OPTIONS.filter(
        ({ value }) => !ADMIN_QUIZ_SOLVES_SORTS.includes(value),
      );
