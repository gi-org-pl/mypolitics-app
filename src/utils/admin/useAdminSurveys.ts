import { useCallback, useEffect, useState } from "react";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { listAdminSurveys } from "@/services/admin/client/listAdminSurveys";
import type { AdminSurveysOutcome } from "@/types/admin";

const readSurveys = (signal: AbortSignal) =>
  listAdminSurveys(getAdminHttpClient(), signal);

// Every quiz with its status, read once per visit and per retry; undefined
// while it is read. A reading that is left is cancelled and its answer
// ignored.
export const useAdminSurveys = (
  load: (signal: AbortSignal) => Promise<AdminSurveysOutcome> = readSurveys,
): { outcome?: AdminSurveysOutcome; retry: () => void } => {
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<{
    attempt: number;
    outcome: AdminSurveysOutcome;
  }>();

  useEffect(() => {
    const controller = new AbortController();

    load(controller.signal).then((outcome) => {
      if (!controller.signal.aborted) setRead({ attempt, outcome });
    });

    return () => controller.abort();
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  return {
    outcome: read?.attempt === attempt ? read.outcome : undefined,
    retry,
  };
};
