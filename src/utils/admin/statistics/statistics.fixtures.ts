import { SOLVE_DAYS } from "@/constants/admin-statistics";
import type { AdminQuizProject } from "@/types/admin-quizzes";
import type {
  DailySolvesReport,
  DailySolvesSeries,
  ProjectStatistics,
} from "@/types/admin-statistics";

import { getProjectFront } from "./getProjectFront";
import { toSolveCounts } from "./toSolveCounts";

// The days of a fictional quiz: slowly more of them, fewer on every seventh
// day, and a week that stands out.
const toDays = (size: number): number[] =>
  Array.from({ length: SOLVE_DAYS }, (_, day) =>
    Math.round(
      size *
        (0.4 + day / SOLVE_DAYS) *
        (day % 7 === 5 ? 0.6 : 1) *
        (day >= 52 && day < 57 ? 2.4 : 1),
    ),
  );

const toSeries = (
  project: AdminQuizProject,
  index: number,
): DailySolvesSeries[] =>
  project.takers
    ? [
        {
          projectId: project.key,
          type: getProjectFront(project)?.type,
          counts: toDays(180 / (index + 1) ** 1.2),
        },
      ]
    : [];

// The solves of fictional quizzes, day by day.
export const createDailySolves = (
  projects: readonly AdminQuizProject[],
): DailySolvesReport => ({
  to: "2026-12-30T10:00:00.000Z",
  series: projects.flatMap(toSeries),
});

// The solves of one fictional quiz.
export const createProjectStatistics = (total?: number): ProjectStatistics => {
  const counts = toDays(140);

  return {
    counts: toSolveCounts(counts, total),
    daily: { to: "2026-12-30T10:00:00.000Z", counts },
  };
};
