import type { Survey } from "@/types/survey";

import { createSession } from "./createSession";
import { getSurveySessionStore } from "./getSurveySessionStore";
import { isSessionFinished } from "./isSessionFinished";
import { removeStoredSession } from "./removeStoredSession";

// A finished session of the quiz gives way to a new one, of which nothing is
// stored until the taker does something. A session on its way is not touched.
export const startFinishedSurveyOver = (survey: Survey): void => {
  const store = getSurveySessionStore(survey);

  if (!isSessionFinished(store.getState())) return;

  store.setState(createSession(survey), true);
  removeStoredSession(survey);
};
