import { SOLVE_DAYS } from "@/constants/admin-statistics";
import type { AdminQuizProject } from "@/types/admin-quizzes";
import type {
  AdminStatisticsData,
  DailySolvesReport,
  StatisticsType,
} from "@/types/admin-statistics";

import { getProjectFront } from "./getProjectFront";
import { rankQuizzes } from "./rankQuizzes";
import { sumCounts } from "./sumCounts";
import { sumDailyCounts } from "./sumDailyCounts";
import { toSolveCounts } from "./toSolveCounts";

// The statistics of the quizzes of a type, or of all of them. The solves of
// all time and the ranking need to know which project is which quiz, which
// the API tells an admin only: without it they are left out. A project
// counts as the type it has now, also for the days before it was changed.
export const toAdminStatistics = (
  report: DailySolvesReport,
  quizzes: { projects: readonly AdminQuizProject[]; hasCards: boolean },
  type: StatisticsType,
): AdminStatisticsData => {
  const projects = quizzes.hasCards ? quizzes.projects : [];
  const types = new Map(
    projects.map((project) => [project.key, getProjectFront(project)?.type]),
  );
  const isChosen = (own: StatisticsType | undefined) =>
    type === "all" || own === type;
  const chosen = projects.filter(({ key }) => isChosen(types.get(key)));
  const series = report.series.filter((entry) =>
    isChosen(types.get(entry.projectId ?? "") ?? entry.type),
  );
  const counts = sumDailyCounts(
    series.map((entry) => entry.counts),
    SOLVE_DAYS,
  );

  return {
    counts: toSolveCounts(
      counts,
      quizzes.hasCards
        ? sumCounts(chosen.map(({ takers = 0 }) => takers))
        : undefined,
    ),
    daily: { to: report.to, counts },
    ranking: rankQuizzes(series, chosen),
  };
};
