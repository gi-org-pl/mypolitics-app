import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS, PROJECT_VERSIONS_PAGE_SIZE } from "@/constants/admin";
import { projectVersionsSchema } from "@/services/admin/schemas/projectVersions";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { ProjectVersionsOutcome } from "@/types/admin-versions";

// The versions of a quiz in every status, newest first
// (GET /v1/project/:id/history, ADMIN or REVIEWER). One page holds the most
// the API gives at once; older versions than that are left out.
export const listProjectVersions = async (
  http: AxiosInstance,
  projectId: string,
  signal?: AbortSignal,
): Promise<ProjectVersionsOutcome> => {
  let data: unknown;

  try {
    ({ data } = await http.get<unknown>(
      ADMIN_ENDPOINTS.projectHistory(projectId),
      { params: { pageSize: PROJECT_VERSIONS_PAGE_SIZE }, signal },
    ));
  } catch (error) {
    return toAdminFailure(error);
  }

  const versions = projectVersionsSchema.safeParse(data);

  return versions.success
    ? { kind: "listed", versions: versions.data }
    : { kind: "failed" };
};
