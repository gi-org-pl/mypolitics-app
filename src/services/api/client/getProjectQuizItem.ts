import { QUIZ_LIST_DETAILS_TIMEOUT_MS } from "@/constants/quiz-list";
import {
  listedSurveySchema,
  type QuizListItem,
  quizListItemSchema,
} from "@/services/api/schemas/quizListItem";
import { isNotFound } from "@/services/api/utils/error/isNotFound";
import { toApiFailure } from "@/services/api/utils/error/toApiFailure";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { SurveyLoadStatus } from "@/types/survey";

import { getProject } from "./getProject";
import { getSurveyReply } from "./getSurveyReply";

const OPTIONS = { timeoutMs: QUIZ_LIST_DETAILS_TIMEOUT_MS };

// The latest quiz of a project as an item of the list of quizzes, with the
// tags it is given: for a project the API's list has no quiz of. A quiz known
// already is not read again: its item says what is known and leaves out the
// details, as an item of the API's list does. When the API does not answer in
// time, the quiz known of the project stays, whichever version it is. A quiz
// of any other project is refused. It never rejects: a quiz that cannot be
// read and is not known gives nothing.
export const getProjectQuizItem = async (
  projectId: string,
  tags: string[],
  language: string,
  known: readonly QuizListEntry[],
): Promise<QuizListItem | undefined> => {
  // No quiz read here was solved on the old site, so the takers known of it
  // are those the API counted.
  const toKnownItem = (
    entry?: QuizListEntry,
    totalSolvedSurveys = entry?.takers,
  ): QuizListItem | undefined =>
    quizListItemSchema.safeParse({
      id: entry?.surveyId,
      title: entry?.name,
      description: entry?.description,
      questionCount: entry?.questionCount,
      tags,
      project: { id: projectId, totalSolvedSurveys },
    }).data;
  const lastKnown = toKnownItem(
    known.find((entry) => entry.projectId?.toLowerCase() === projectId),
  );
  const result = await getProject(projectId, OPTIONS);

  if (result.status === SurveyLoadStatus.Failed) return lastKnown;
  if (result.status !== SurveyLoadStatus.Ready) return undefined;

  const { latestSurveyId: id, totalSolvedSurveys } = result.project;

  if (id === undefined) return undefined;

  const knownItem = toKnownItem(
    known.find(({ surveyId, hasDetails }) => hasDetails && surveyId === id),
    totalSolvedSurveys,
  );

  if (knownItem) return knownItem;

  try {
    const {
      projectId: ownerId,
      questions,
      ...survey
    } = listedSurveySchema.parse(await getSurveyReply(id, language, OPTIONS));

    if (ownerId.toLowerCase() !== projectId.toLowerCase()) return undefined;

    return {
      ...survey,
      createdAt: survey.createdAt ?? null,
      questionCount: questions?.length,
      tags,
      project: { id: projectId, totalSolvedSurveys },
    };
  } catch (error) {
    return isNotFound(toApiFailure(error)) ? undefined : lastKnown;
  }
};
