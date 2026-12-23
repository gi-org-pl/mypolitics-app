import {
  listedSurveySchema,
  type QuizListItem,
  quizListItemSchema,
} from "@/services/api/schemas/quizListItem";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { SurveyLoadStatus } from "@/types/survey";

import { getProject } from "./getProject";
import { getSurveyReply } from "./getSurveyReply";

// The latest quiz of a project as an item of the list of quizzes, with the
// tags it is given: for a project the API's list has no quiz of. A quiz known
// already is not read again: its item says what is known and leaves out the
// details, as an item of the API's list does. A quiz of any other project is
// refused. It never rejects: a quiz that cannot be read gives nothing.
export const getProjectQuizItem = async (
  projectId: string,
  tags: string[],
  language: string,
  knownById: ReadonlyMap<string, QuizListEntry>,
): Promise<QuizListItem | undefined> => {
  const result = await getProject(projectId);

  if (result.status !== SurveyLoadStatus.Ready) return undefined;

  const { latestSurveyId: id, totalSolvedSurveys } = result.project;

  if (id === undefined) return undefined;

  const project = { id: projectId, totalSolvedSurveys };
  const known = knownById.get(id);
  const knownItem = quizListItemSchema.safeParse({
    id,
    title: known?.name,
    description: known?.description,
    questionCount: known?.questionCount,
    tags,
    project,
  }).data;

  if (knownItem) return knownItem;

  try {
    const {
      projectId: ownerId,
      questions,
      ...survey
    } = listedSurveySchema.parse(await getSurveyReply(id, language));

    if (ownerId.toLowerCase() !== projectId.toLowerCase()) return undefined;

    return {
      ...survey,
      createdAt: survey.createdAt ?? null,
      questionCount: questions?.length,
      tags,
      project,
    };
  } catch {
    return undefined;
  }
};
