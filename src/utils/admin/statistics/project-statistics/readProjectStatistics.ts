import type { AxiosInstance } from "axios";

import { SOLVE_DAYS } from "@/constants/admin-statistics";
import { getDailySolves } from "@/services/admin/client/getDailySolves";
import type { ProjectStatisticsOutcome } from "@/types/admin-statistics";

import { sumDailyCounts } from "../sumDailyCounts";
import { toSolveCounts } from "../toSolveCounts";
import { countProjectSolves } from "./countProjectSolves";

// How much a quiz is solved: all its versions together, ever and on each of
// the last days. The API leaves out of its days a quiz nobody solved in
// them, so such a quiz has zeros.
export const readProjectStatistics = async (
  http: AxiosInstance,
  projectId: string,
  signal?: AbortSignal,
): Promise<ProjectStatisticsOutcome> => {
  const [solves, total] = await Promise.all([
    getDailySolves(signal),
    countProjectSolves(http, projectId, signal),
  ]);

  if (solves.kind !== "read") return { kind: "failed" };

  const { to, series } = solves.report;
  const counts = sumDailyCounts(
    series
      .filter((entry) => entry.projectId === projectId)
      .map((entry) => entry.counts),
    SOLVE_DAYS,
  );

  return {
    kind: "ready",
    statistics: { counts: toSolveCounts(counts, total), daily: { to, counts } },
  };
};
