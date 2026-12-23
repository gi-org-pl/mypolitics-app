import type { ApiRequestOptions } from "@/types/api";
import { type Survey, SurveyLoadStatus } from "@/types/survey";

import { getProject } from "./getProject";

// The version published in place of the quiz, as its project tells. The
// project is asked and not the quiz, because the reply of a quiz may be some
// minutes old. Nothing is found while the quiz itself is still published,
// when no version made after it is, and when this cannot be told.
export const findNewerSurveyId = async (
  {
    id,
    projectId,
    createdAt = "",
  }: Pick<Survey, "id" | "projectId" | "createdAt">,
  options?: ApiRequestOptions,
): Promise<string | undefined> => {
  if (projectId === undefined) return undefined;

  const result = await getProject(projectId, options);

  if (result.status !== SurveyLoadStatus.Ready) return undefined;

  const { publishedSurveys = [] } = result.project;
  const newest = publishedSurveys.at(-1);

  return newest !== undefined &&
    publishedSurveys.every((survey) => survey.id !== id) &&
    Date.parse(newest.createdAt) > Date.parse(createdAt)
    ? newest.id
    : undefined;
};
