import type { TextStorage } from "@/types/storage";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { notifySurveyProgress } from "./surveyProgressListeners";

// The record of a quiz goes: the taker has reached the result, or the record
// is of no use. The copy an earlier version of the app kept in the storage of
// the tab goes with it.
export const removeStoredSession = (
  surveyId: string,
  storages: (TextStorage | undefined)[] = [
    getSafeLocalStorage(),
    getSafeSessionStorage(),
  ],
): void => {
  const key = getSessionStorageKey(surveyId);

  for (const storage of storages) storage?.removeItem(key);

  notifySurveyProgress();
};
