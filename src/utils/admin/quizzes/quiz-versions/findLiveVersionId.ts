import type { ProjectVersion } from "@/types/admin-versions";

// The version the takers of a quiz get: the newest published one that no
// other published one was made from. The project names a latest version too,
// but keeps the old name after a new one is published, so it is not asked.
export const findLiveVersionId = (
  versions: readonly (Pick<ProjectVersion, "id" | "status"> & {
    previousVersionId?: string | null;
  })[], // newest first
): string | undefined => {
  const published = versions.filter(({ status }) => status === "PUBLISHED");
  const replaced = new Set(
    published.map(({ previousVersionId }) => previousVersionId),
  );

  return published.find(({ id }) => !replaced.has(id))?.id;
};
