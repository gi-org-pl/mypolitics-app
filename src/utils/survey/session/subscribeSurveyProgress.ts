import { SURVEY_SESSION_STORAGE_KEY } from "@/constants/survey";

import { surveyProgressListeners } from "./surveyProgressListeners";

// Tells of every change of the stored progress. A change made on this page
// tells the listeners at once; one made in another tab comes as a storage
// event - of a record of a quiz, or of the whole storage being cleared.
export const subscribeSurveyProgress = (onChange: () => void) => {
  const onStorage = ({ key }: StorageEvent) => {
    if (key === null || key.startsWith(SURVEY_SESSION_STORAGE_KEY)) onChange();
  };

  surveyProgressListeners.add(onChange);
  window.addEventListener("storage", onStorage);

  return () => {
    surveyProgressListeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
};
