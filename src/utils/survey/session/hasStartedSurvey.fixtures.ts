import { SURVEY_SESSION_VERSION } from "@/constants/survey";
import { getProjectId } from "@/utils/survey/getProjectId";

import { getSessionStorageKey } from "./getSessionStorageKey";

// The record the store writes for a quiz of this slug into the storage of the
// tab, with the entries given: a taker who has answered that many questions.
export const storeSurveyRecord = (
  slug: string,
  options: { answers?: number; areCategoriesConfirmed?: boolean } = {},
): void => {
  const projectId = getProjectId(slug) ?? slug;
  const { answers = 0, areCategoriesConfirmed = false } = options;

  sessionStorage.setItem(
    getSessionStorageKey(projectId),
    JSON.stringify({
      version: SURVEY_SESSION_VERSION,
      state: {
        id: "0b7d6b43-2f43-4c0f-8d0a-6d2b1f0f6a11",
        surveyId: projectId,
        entries: Array.from({ length: answers }, (_, index) => ({
          questionId: `question-${index}`,
          answerId: "answer",
        })),
        prioritizedCategoryIds: [],
        areCategoriesConfirmed,
        phase: "questions",
        areCheckpointsOff: false,
        demographics: {},
        areDemographicsGiven: false,
        checkpointRecord: { cardsShown: [], timeSamples: [] },
      },
    }),
  );
};
