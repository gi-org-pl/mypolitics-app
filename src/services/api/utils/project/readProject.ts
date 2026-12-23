import { projectResponseSchema } from "@/services/api/schemas/project";
import type { ProjectLoadResult, ProjectSurvey } from "@/types/project";
import { SurveyLoadStatus } from "@/types/survey";

// The survey of a project that is taken now. The API keeps naming the survey
// that was the latest before a new version was published, so a survey that is
// not among the published ones gives way to the newest of them.
const getLatestSurveyId = (
  latestSurveyId: string | null,
  publishedSurveys: ProjectSurvey[] = [],
): string | undefined => {
  if (latestSurveyId === null) return undefined;

  return publishedSurveys.some(({ id }) => id === latestSurveyId)
    ? latestSurveyId
    : (publishedSurveys.at(-1)?.id ?? latestSurveyId);
};

export const readProject = (
  response: unknown,
  projectId: string,
): ProjectLoadResult => {
  const { success, data } = projectResponseSchema.safeParse(response);

  if (!success) return { status: SurveyLoadStatus.Failed };

  return {
    status: SurveyLoadStatus.Ready,
    project: {
      id: projectId,
      latestSurveyId: getLatestSurveyId(data.latestSurveyId, data.surveys),
      ...(data.totalSolvedSurveys !== undefined && {
        totalSolvedSurveys: data.totalSolvedSurveys,
      }),
      ...(data.surveys !== undefined && { publishedSurveys: data.surveys }),
    },
  };
};
