import type { TextStorage } from "@/types/storage";
import type { Survey } from "@/types/survey";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { getSurveyRecordKey } from "./getSurveyRecordKey";
import { notifySurveyProgress } from "./surveyProgressListeners";

// The record of a quiz goes: the taker has reached the result, or the record
// is of no use. The copies an earlier version of the app kept under the key
// of the survey - in the storage kept for good or in that of the tab - go
// with it.
export const removeStoredSession = (
  survey: Pick<Survey, "id" | "projectId">,
  storages: (TextStorage | undefined)[] = [
    getSafeLocalStorage(),
    getSafeSessionStorage(),
  ],
): void => {
  const keys = [getSurveyRecordKey(survey), getSessionStorageKey(survey.id)];

  for (const storage of storages) {
    for (const key of keys) storage?.removeItem(key);
  }

  notifySurveyProgress();
};
