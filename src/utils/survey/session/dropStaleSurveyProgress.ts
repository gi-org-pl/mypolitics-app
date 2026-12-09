import type { Survey } from "@/types/survey";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";

import { getSurveyFingerprint } from "./getSurveyFingerprint";
import { readStoredSession } from "./readStoredSession";

// The quiz has been read, so the progress kept for it can be checked against
// it before anyone is offered to continue: a record that cannot be read, has
// expired or is for another version of the quiz is removed, and the start
// buttons of the quiz go back to the plain start.
export const dropStaleSurveyProgress = (survey: Survey): void => {
  const local = getSafeLocalStorage();

  if (!local) return;

  readStoredSession({
    surveyId: survey.id,
    fingerprint: getSurveyFingerprint(survey),
    now: Date.now(),
    local,
    tab: getSafeSessionStorage(),
  });
};
