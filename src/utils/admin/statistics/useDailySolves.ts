import { useCallback, useEffect, useState } from "react";

import { getDailySolves } from "@/services/admin/client/getDailySolves";
import type { DailySolvesOutcome } from "@/types/admin-statistics";

type Load = (signal: AbortSignal) => Promise<DailySolvesOutcome>;

// The solves of every quiz day by day, read when the statistics open and
// again on a retry; undefined while they are read. A reading that is left is
// cancelled and its answer ignored.
export const useDailySolves = (
  load: Load = getDailySolves,
): { outcome?: DailySolvesOutcome; retry: () => void } => {
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<{
    attempt: number;
    outcome: DailySolvesOutcome;
  }>();

  useEffect(() => {
    const controller = new AbortController();

    load(controller.signal).then((outcome) => {
      if (!controller.signal.aborted) setRead({ attempt, outcome });
    });

    return () => controller.abort();
  }, [load, attempt]);

  return {
    outcome: read?.attempt === attempt ? read.outcome : undefined,
    retry: useCallback(() => setAttempt((count) => count + 1), []),
  };
};
