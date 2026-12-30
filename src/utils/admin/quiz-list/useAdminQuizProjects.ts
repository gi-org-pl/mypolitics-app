import { useCallback, useEffect, useState } from "react";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import type { AdminQuizProjectsOutcome } from "@/types/admin-quizzes";

import { readAdminQuizProjects } from "./readAdminQuizProjects";

type Load = (
  language: string,
  signal: AbortSignal,
) => Promise<AdminQuizProjectsOutcome>;

const readProjects: Load = (language, signal) =>
  readAdminQuizProjects(getAdminHttpClient(), language, signal);

// Every quiz of the panel, read when the list opens, again in another
// language and on a retry; undefined while it is read. A reading that is
// left is cancelled and its answer ignored.
export const useAdminQuizProjects = (
  language: string,
  load: Load = readProjects,
): { outcome?: AdminQuizProjectsOutcome; retry: () => void } => {
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<{
    key: string;
    outcome: AdminQuizProjectsOutcome;
  }>();
  const key = `${language}:${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    load(language, controller.signal).then((outcome) => {
      if (!controller.signal.aborted) setRead({ key, outcome });
    });

    return () => controller.abort();
  }, [load, language, key]);

  return {
    outcome: read?.key === key ? read.outcome : undefined,
    retry: useCallback(() => setAttempt((count) => count + 1), []),
  };
};
