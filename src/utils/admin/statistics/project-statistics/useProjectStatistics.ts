import { useCallback, useEffect, useState } from "react";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import type {
  ProjectStatisticsOutcome,
  ProjectStatisticsState,
} from "@/types/admin-statistics";

import { readProjectStatistics } from "./readProjectStatistics";

type Load = (
  projectId: string,
  signal: AbortSignal,
) => Promise<ProjectStatisticsOutcome>;

const readStatistics: Load = (projectId, signal) =>
  readProjectStatistics(getAdminHttpClient(), projectId, signal);

// How much a quiz is solved, read when it is given - so only once somebody
// wants to see it - and again on a retry. A reading that is left is cancelled
// and its answer ignored.
export const useProjectStatistics = (
  quiz: { projectId?: string } | undefined,
  load: Load = readStatistics,
): { state: ProjectStatisticsState; retry: () => void } => {
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<{
    key: string;
    outcome: ProjectStatisticsOutcome;
  }>();
  const projectId = quiz?.projectId;
  const key = `${projectId}|${attempt}`;

  useEffect(() => {
    if (projectId === undefined) return;

    const controller = new AbortController();

    load(projectId, controller.signal).then((outcome) => {
      if (!controller.signal.aborted) setRead({ key, outcome });
    });

    return () => controller.abort();
  }, [load, projectId, key]);

  const outcome: ProjectStatisticsState =
    quiz && projectId === undefined ? { kind: "failed" } : { kind: "loading" };

  return {
    state: read?.key === key ? read.outcome : outcome,
    retry: useCallback(() => setAttempt((count) => count + 1), []),
  };
};
