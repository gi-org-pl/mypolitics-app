import { SURVEY_SESSION_VERSION } from "@/constants/survey";
import { getProjectId } from "@/utils/survey/getProjectId";

import { getSessionStorageKey } from "./getSessionStorageKey";

interface StoreOptions {
  answers?: number;
  areCategoriesConfirmed?: boolean;
  savedAt?: number; // default: now
  fingerprint?: string | null; // null: a record without one, as the storage of the tab kept it
  storage?: Storage; // default: the storage kept for good
}

// The record the store writes for a quiz of this slug, with the entries given:
// a taker who has answered that many questions.
export const storeSurveyRecord = (
  slug: string,
  {
    answers = 0,
    areCategoriesConfirmed = false,
    savedAt = Date.now(),
    fingerprint = "fingerprint",
    storage = localStorage,
  }: StoreOptions = {},
): void => {
  const projectId = getProjectId(slug) ?? slug;

  storage.setItem(
    getSessionStorageKey(projectId),
    JSON.stringify({
      version: SURVEY_SESSION_VERSION,
      ...(fingerprint === null ? {} : { savedAt, fingerprint }),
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
