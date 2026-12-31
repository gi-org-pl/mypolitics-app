import type { Survey } from "@/types/survey";
import { createSession } from "@/utils/survey/session/createSession";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { removeStoredSession } from "@/utils/survey/session/removeStoredSession";

// The answers to the survey of a study leave this browser: the page and its
// storage alike. The new session is written first, so that the record it
// leaves goes too.
export const forgetProbeAnswers = (probe: Survey): void => {
  getSurveySessionStore(probe).setState(createSession(probe), true);
  removeStoredSession(probe);
};
