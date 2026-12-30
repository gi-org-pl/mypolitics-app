import type { MyQuizGroup, MyQuizzesSort } from "@/types/my-quizzes";

import { sortMyQuizzes } from "./sortMyQuizzes";

// The quizzes in the chosen order of their newest versions, as a new list.
export const sortMyQuizGroups = (
  groups: readonly MyQuizGroup[],
  sort: MyQuizzesSort,
): MyQuizGroup[] => {
  const byFront = new Map(groups.map((group) => [group.front, group]));

  return sortMyQuizzes([...byFront.keys()], sort).flatMap(
    (front) => byFront.get(front) ?? [],
  );
};
