import { SURVEY_SESSION_MAX_AGE_MS } from "@/constants/survey";
import { safely } from "@/utils/function/safely";

import { type StoredRecord, storedRecordSchema } from "./storedRecordSchema";

interface ParseOptions {
  surveyId?: string; // given: the record must be of this very survey
  now: number;
  fingerprint?: string; // given: the record must be for this very version of the quiz
}

// The record in a text of storage, when it can be continued: it is JSON, it
// passes the schema, it was changed within the last 30 days, and - when the
// quiz is at hand - it is of the quiz's survey and was made for the quiz as
// it is now. Anything else is nothing, and the caller drops the text.
export const parseStoredRecord = (
  text: string | null,
  { surveyId, now, fingerprint }: ParseOptions,
): StoredRecord | undefined => {
  if (text === null) return undefined;

  const parsed = safely<unknown>(() => JSON.parse(text), undefined);
  const { success, data } = storedRecordSchema.safeParse(parsed);

  if (
    !success ||
    (surveyId !== undefined && data.state.surveyId !== surveyId) ||
    now - data.savedAt > SURVEY_SESSION_MAX_AGE_MS ||
    (fingerprint !== undefined && data.fingerprint !== fingerprint)
  ) {
    return undefined;
  }

  return data;
};
