import { getProject } from "@/services/api/client/getProject";
import type { getSurvey } from "@/services/api/client/getSurvey";
import { SurveyLoadStatus } from "@/types/survey";

import { type ApiReadResult, readSurveyFromApi } from "./readSurveyFromApi";

// The quiz of a project - the survey the project names as its latest - as a
// quiz draft, without storing it. A project with no survey to take is a quiz
// that is not found.
export const readProjectFromApi = async (
  projectId: string,
  readProject: typeof getProject = getProject,
  read?: typeof getSurvey,
): Promise<ApiReadResult> => {
  const result = await readProject(projectId);

  if (result.status !== SurveyLoadStatus.Ready) {
    return {
      ok: false,
      error:
        result.status === SurveyLoadStatus.NotFound ? "not-found" : "failed",
    };
  }

  const { latestSurveyId } = result.project;

  return latestSurveyId === undefined
    ? { ok: false, error: "not-found" }
    : readSurveyFromApi(latestSurveyId, read);
};
