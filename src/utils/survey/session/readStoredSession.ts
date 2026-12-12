import type { TextStorage } from "@/types/storage";
import type { Survey } from "@/types/survey";
import { safely } from "@/utils/function/safely";

import { fitsSurveyStructure } from "./fitsSurveyStructure";
import { getSessionStorageKey } from "./getSessionStorageKey";
import { getSurveyRecordKey } from "./getSurveyRecordKey";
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
// removed, and the quiz starts over without a word.
//
// The record is kept under the key of the quiz's project
// (`getSurveyRecordKey`). Two places an earlier version of the app used are
// read after it, and a record found there is moved under that key: the key
// of the survey in the storage kept for good, checked like any record, and
// the key of the survey in the storage of the tab. A record of the tab
// carries no fingerprint to compare, so it is moved only when it names
// nothing the quiz does not have (`fitsSurveyStructure`), and is stamped with
// the fingerprint of the quiz then; one that does not match starts the quiz
// over.
export const readStoredSession = ({
  survey,
  fingerprint,
  now,
  local,
  tab,
}: ReadOptions): StoredRecord | undefined => {
  const surveyId = survey.id;
  const key = getSurveyRecordKey(survey);
  const surveyKey = getSessionStorageKey(surveyId);
  const options = { surveyId, now, fingerprint };
  const text = local.getItem(key);
  const record = parseStoredRecord(text, options);

  if (record) return record;

  if (text !== null) {
    local.removeItem(key);
    notifySurveyProgress();
  }

  const surveyText = surveyKey === key ? null : local.getItem(surveyKey);

  if (surveyText !== null) {
    const surveyRecord = parseStoredRecord(surveyText, options);

    local.removeItem(surveyKey);
    if (surveyRecord) local.setItem(key, surveyText);
    notifySurveyProgress();

    if (surveyRecord) return surveyRecord;
  }

  const tabText = tab?.getItem(surveyKey) ?? null;

  if (tabText === null) return undefined;

  tab?.removeItem(surveyKey);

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
