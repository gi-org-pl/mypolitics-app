import { RANKED_QUIZ_COUNT } from "@/constants/admin-statistics";
import type { AdminQuizProject } from "@/types/admin-quizzes";
import type { DailySolvesSeries, RankedQuiz } from "@/types/admin-statistics";

import { getProjectFront } from "./getProjectFront";
import { sumCounts } from "./sumCounts";

// The quizzes solved the most in the series, one row for a project. Those
// nobody solved, or that the panel does not list, are left out.
export const rankQuizzes = (
  series: readonly DailySolvesSeries[],
  projects: readonly AdminQuizProject[],
): RankedQuiz[] =>
  projects
    .flatMap((project) => {
      const front = getProjectFront(project);
      const solves = sumCounts(
        series
          .filter(({ projectId }) => projectId === project.key)
          .map(({ counts }) => sumCounts(counts)),
      );

      return front && solves > 0 ? [{ project, front, solves }] : [];
    })
    .sort((first, second) => second.solves - first.solves)
    .slice(0, RANKED_QUIZ_COUNT);
