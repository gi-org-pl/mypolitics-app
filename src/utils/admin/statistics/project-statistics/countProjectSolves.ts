import type { AxiosInstance } from "axios";

import { listProjectVersions } from "@/services/admin/client/listProjectVersions";
import { getQuizResultCount } from "@/services/owner-quizzes/client/getQuizResultCount";

import { sumCounts } from "../sumCounts";

// How many times a quiz was solved, all its versions together, as the list of
// the panel counts it. The API counts each version on its own, so nothing is
// told when one of them is missing: a sum without it would be wrong.
export const countProjectSolves = async (
  http: AxiosInstance,
  projectId: string,
  signal?: AbortSignal,
): Promise<number | undefined> => {
  const outcome = await listProjectVersions(http, projectId, signal);

  if (outcome.kind !== "listed") return undefined;

  const { versions } = outcome;
  const isWhole = versions.length === versions[0]?.number;

  if (!isWhole) return undefined;

  const counts = await Promise.all(
    versions.map(({ id }) => getQuizResultCount(id, { signal })),
  );
  const known = counts.filter((count) => count !== undefined);

  return known.length === counts.length ? sumCounts(known) : undefined;
};
