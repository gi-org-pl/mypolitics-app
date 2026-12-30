import type { MyQuizGroup, MyQuizzesFilter } from "@/types/my-quizzes";
import { listGroupVersions } from "@/utils/my-quizzes/listGroupVersions";

import { isInFilter } from "./isInFilter";

// The quizzes a filter lets through, by any of their versions, in their
// order.
export const filterMyQuizzes = (
  groups: readonly MyQuizGroup[],
  filter: MyQuizzesFilter,
): MyQuizGroup[] =>
  groups.filter((group) =>
    listGroupVersions(group).some((quiz) => isInFilter(quiz, filter)),
  );
