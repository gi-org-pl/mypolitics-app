import type { TextStorage } from "@/types/storage";
import type { Survey, SurveySession } from "@/types/survey";
import { getSurveyRecordKey } from "@/utils/survey/session/getSurveyRecordKey";
import { parseStoredRecord } from "@/utils/survey/session/parseStoredRecord";

// Whether the storage holds every answer of the session. A write the browser
// refuses is dropped without a word (`getSafeLocalStorage`), so the record is
// read back and compared instead of being taken for granted.
export const isProgressSaved = (
  survey: Survey,
  { id, entries }: Pick<SurveySession, "id" | "entries">,
  storage: TextStorage | undefined,
): boolean => {
  if (!storage) return false;

  const record = parseStoredRecord(
    storage.getItem(getSurveyRecordKey(survey)),
    { surveyId: survey.id, now: Date.now() },
  );

  return (
    record?.state.id === id &&
    entries.every(({ questionId, answerId }, index) => {
      const stored = record.state.entries[index];

      return stored?.questionId === questionId && stored.answerId === answerId;
    })
  );
};
