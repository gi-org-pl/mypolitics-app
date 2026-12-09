import { MY_QUIZ_STATUS_FILTERS } from "@/constants/my-quizzes";
import type { MyQuiz, MyQuizzesFilter } from "@/types/my-quizzes";

// How many quizzes each filter holds; "all" holds every one.
export const countMyQuizzes = (
  quizzes: readonly MyQuiz[],
): Record<MyQuizzesFilter, number> => {
  const counts: Record<MyQuizzesFilter, number> = {
    all: quizzes.length,
    returned: 0,
    draft: 0,
    "in-review": 0,
    published: 0,
    rejected: 0,
    removed: 0,
    replaced: 0,
  };

  for (const quiz of quizzes) counts[MY_QUIZ_STATUS_FILTERS[quiz.status]] += 1;

  return counts;
};
