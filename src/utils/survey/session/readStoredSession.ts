import type { TextStorage } from "@/types/storage";
import type { Survey } from "@/types/survey";
import { safely } from "@/utils/function/safely";

import { fitsSurveyStructure } from "./fitsSurveyStructure";
import { getSessionStorageKey } from "./getSessionStorageKey";
import { parseStoredRecord } from "./parseStoredRecord";
import { type StoredRecord, storedRecordSchema } from "./storedRecordSchema";
import { storedSessionSchema } from "./storedSessionSchema";
import { notifySurveyProgress } from "./surveyProgressListeners";

interface ReadOptions {
  survey: Survey; // the quiz as it is now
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
// storage kept for good - but only when it names nothing the quiz does not
// have (`fitsSurveyStructure`): it carries no fingerprint to compare, so it is
// checked against the quiz itself, and a record that does not match starts the
// quiz over. Only then is it stamped with the fingerprint of the quiz.
export const readStoredSession = ({
  survey,
  fingerprint,
  now,
  local,
  tab,
}: ReadOptions): StoredRecord | undefined => {
  const surveyId = survey.id;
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

  if (
    !legacy.success ||
    legacy.data.state.surveyId !== surveyId ||
    !fitsSurveyStructure(survey, legacy.data.state)
  ) {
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
