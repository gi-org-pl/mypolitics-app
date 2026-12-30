import { useEffect, useState } from "react";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import type { SurveyReviewStatus } from "@/types/admin";
import type { AdminQuizVersion } from "@/types/admin-versions";

import { readQuizVersions } from "./readQuizVersions";

type VersionsLoader = (
  projectId: string,
  signal: AbortSignal,
) => Promise<AdminQuizVersion[]>;

const readVersions: VersionsLoader = (projectId, signal) =>
  readQuizVersions(getAdminHttpClient(), projectId, signal);

// The versions of the quiz under review, for the switch between them. Read
// again when the status of the quiz changes, since publishing it retires
// another version. None while they are read and when the reading fails: the
// switch is then left out and the review goes on.
export const useQuizVersions = (
  projectId: string | undefined,
  status: SurveyReviewStatus | undefined,
  load: VersionsLoader = readVersions,
): AdminQuizVersion[] => {
  const [read, setRead] = useState<{
    key: string;
    versions: AdminQuizVersion[];
  }>();
  const key = JSON.stringify([projectId, status]);

  useEffect(() => {
    if (projectId === undefined) return;

    const controller = new AbortController();

    load(projectId, controller.signal)
      .catch((): AdminQuizVersion[] => [])
      .then((versions) => {
        if (!controller.signal.aborted) setRead({ key, versions });
      });

    return () => controller.abort();
  }, [load, projectId, key]);

  return read?.key === key ? read.versions : [];
};
