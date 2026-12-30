import type { AxiosInstance } from "axios";

import { listProjectVersions } from "@/services/admin/client/listProjectVersions";
import type { AdminQuizVersion } from "@/types/admin-versions";

import { findLiveVersionId } from "./findLiveVersionId";

// The versions of a quiz, newest first, with the one its takers get now
// marked. None when they cannot be read.
export const readQuizVersions = async (
  http: AxiosInstance,
  projectId: string,
  signal?: AbortSignal,
): Promise<AdminQuizVersion[]> => {
  const outcome = await listProjectVersions(http, projectId, signal);

  if (outcome.kind !== "listed") return [];

  const liveId = findLiveVersionId(outcome.versions);

  return outcome.versions.map((version) => ({
    ...version,
    isLive: version.id === liveId,
  }));
};
