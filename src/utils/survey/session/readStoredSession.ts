import type { TextStorage } from "@/types/storage";
import { safely } from "@/utils/function/safely";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { parseStoredRecord } from "./parseStoredRecord";
import { type StoredRecord, storedRecordSchema } from "./storedRecordSchema";
import { storedSessionSchema } from "./storedSessionSchema";
import { notifySurveyProgress } from "./surveyProgressListeners";

interface ReadOptions {
  surveyId: string;
  fingerprint: string; // of the quiz as it is now
  now: number;
  local: TextStorage; // where the progress is kept, for good
  tab?: TextStorage; // where it was kept before: a record there is moved
}

// The record to continue a quiz from, or nothing. The quiz is at hand, so
// the record has to be for this very version of it: a record that cannot be
// read, has expired, is for another version or is the quiz's no more is
// removed, and the quiz starts over without a word. A record that an earlier
// version of the app kept in the storage of the tab is moved to the
// storage kept for good, stamped as made for the quiz as it is now.
export const readStoredSession = ({
  surveyId,
  fingerprint,
  now,
  local,
  tab,
}: ReadOptions): StoredRecord | undefined => {
  const key = getSessionStorageKey(surveyId);
  const text = local.getItem(key);
  const record = parseStoredRecord(text, { surveyId, now, fingerprint });

  if (record) return record;

  if (text !== null) {
    local.removeItem(key);
    notifySurveyProgress();
  }

  const tabText = tab?.getItem(key) ?? null;

  if (tabText === null) return undefined;

  tab?.removeItem(key);

  const legacy = storedSessionSchema.safeParse(
    safely<unknown>(() => JSON.parse(tabText), undefined),
  );

  if (!legacy.success || legacy.data.state.surveyId !== surveyId) {
    return undefined;
  }

  const moved = storedRecordSchema.parse({
    ...legacy.data,
    savedAt: now,
    fingerprint,
  });

  local.setItem(key, JSON.stringify(moved));
  notifySurveyProgress();

  return moved;
};
