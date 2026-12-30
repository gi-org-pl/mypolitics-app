import { MY_QUIZ_STATUS_FILTERS } from "@/constants/my-quizzes";
import type { MyQuizGroup, MyQuizzesFilter } from "@/types/my-quizzes";
import { listGroupVersions } from "@/utils/my-quizzes/listGroupVersions";

// How many quizzes each filter holds; "all" holds every one. A quiz counts
// once in each filter that one of its versions belongs to.
export const countMyQuizzes = (
  groups: readonly MyQuizGroup[],
): Record<MyQuizzesFilter, number> => {
  const counts: Record<MyQuizzesFilter, number> = {
    all: groups.length,
    returned: 0,
    draft: 0,
    "in-review": 0,
    published: 0,
    rejected: 0,
    removed: 0,
    replaced: 0,
  };

  for (const group of groups) {
    const filters = new Set(
      listGroupVersions(group).map(
        ({ status }) => MY_QUIZ_STATUS_FILTERS[status],
      ),
    );

    for (const filter of filters) counts[filter] += 1;
  }

  return counts;
};
