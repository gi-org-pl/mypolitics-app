import type { StorageValue } from "zustand/middleware";
import type { TextStorage } from "@/types/storage";
import type { StoredSurveySession } from "@/types/survey";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";
import type { StoredRecord } from "./storedRecordSchema";
import { notifySurveyProgress } from "./surveyProgressListeners";

type Value = StorageValue<StoredSurveySession>;

// The storage the session's store writes to: every write carries the time of
// the change and the fingerprint of the quiz the session is for, and tells
// the components on this page that the progress changed. The store reads
// nothing through it (`readStoredSession` does).
export const createStampedStorage = (
  textStorage: TextStorage,
  fingerprint: string,
  now: () => number = Date.now,
) => {
  const storage = toJsonStorage<
    Value & Pick<StoredRecord, "savedAt" | "fingerprint">
  >(textStorage);

  return {
    getItem: (): Value | null => null,
    setItem: (name: string, value: Value): void => {
      storage.setItem(name, { ...value, savedAt: now(), fingerprint });
      notifySurveyProgress();
    },
    removeItem: (name: string): void => {
      storage.removeItem(name);
      notifySurveyProgress();
    },
  };
};
