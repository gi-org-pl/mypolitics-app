import type { AdminQuizProjectsOutcome } from "@/types/admin-quizzes";
import type {
  AdminStatisticsState,
  DailySolvesOutcome,
  StatisticsType,
} from "@/types/admin-statistics";

import { toAdminStatistics } from "./toAdminStatistics";

// The statistics once both readings are there, so nothing on the page moves
// as the second one comes; one that fails is told as a failure of them all.
export const toStatisticsState = (
  solves: DailySolvesOutcome | undefined,
  quizzes: AdminQuizProjectsOutcome | undefined,
  type: StatisticsType,
): AdminStatisticsState => {
  if (!solves || !quizzes) return { kind: "loading" };
  if (solves.kind !== "read" || quizzes.kind !== "listed")
    return { kind: "failed" };

  return {
    kind: "ready",
    statistics: toAdminStatistics(solves.report, quizzes, type),
  };
};
