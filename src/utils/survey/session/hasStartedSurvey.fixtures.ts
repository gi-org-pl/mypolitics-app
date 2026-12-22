import { SURVEY_SESSION_VERSION } from "@/constants/survey";
import type { SurveySession } from "@/types/survey";
import { getProjectId } from "@/utils/survey/getProjectId";

import { getSessionStorageKey } from "./getSessionStorageKey";

// The survey the project of the identity quiz names as its latest: what the
// questionnaire is read as, and so what a record names in `state.surveyId`.
// It is not the identifier of the project.
export const FIXTURE_SURVEY_ID = "60beb898-a4e4-4160-88c4-07a9931ab499";

interface StoreOptions {
  answers?: number;
  areCategoriesConfirmed?: boolean;
  phase?: SurveySession["phase"]; // default: the questions
  savedAt?: number; // default: now
  fingerprint?: string | null; // null: a record without one, as the storage of the tab kept it
  storage?: Storage; // default: the storage kept for good
  surveyId?: string; // the survey the record is of; default: `FIXTURE_SURVEY_ID`
  keyedBySurvey?: boolean; // under the key of the survey, where an earlier version of the app kept it
}

// The record the store writes for a quiz of this slug, under the key it
// writes it under (that of the quiz's project), with the entries given: a
// taker who has answered that many questions.
export const storeSurveyRecord = (
  slug: string,
  {
    answers = 0,
    areCategoriesConfirmed = false,
    phase = "questions",
    savedAt = Date.now(),
    fingerprint = "fingerprint",
    storage = localStorage,
    surveyId = FIXTURE_SURVEY_ID,
    keyedBySurvey = false,
  }: StoreOptions = {},
): void => {
  const projectId = getProjectId(slug) ?? slug;

  storage.setItem(
    getSessionStorageKey(keyedBySurvey ? surveyId : projectId),
    JSON.stringify({
      version: SURVEY_SESSION_VERSION,
      ...(fingerprint === null ? {} : { savedAt, fingerprint }),
      state: {
        id: "0b7d6b43-2f43-4c0f-8d0a-6d2b1f0f6a11",
        surveyId,
        entries: Array.from({ length: answers }, (_, index) => ({
          questionId: `question-${index}`,
          answerId: "answer",
        })),
        prioritizedCategoryIds: [],
        areCategoriesConfirmed,
        phase,
        areCheckpointsOff: false,
        demographics: {},
        areDemographicsGiven: false,
        checkpointRecord: { cardsShown: [], timeSamples: [] },
      },
    }),
  );
};
