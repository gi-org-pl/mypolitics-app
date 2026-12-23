import type { TextStorage } from "@/types/storage";
import { getProjectId } from "@/utils/survey/getProjectId";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { isSessionFinished } from "./isSessionFinished";
import { parseStoredRecord } from "./parseStoredRecord";

// Whether the taker has begun the quiz of this slug and not left it for its
// result: the storage holds a record under the key of the quiz's project
// (`getSurveyRecordKey`) that can be read, was changed within the last 30
// days, and has an answer, a skipped question or the confirmed categories in
// it. A finished quiz is not started: its record is removed when the taker is
// sent to the result, and one left at the short results does not count.
//
// Nothing here has the quiz at hand, so neither its survey nor its version is
// compared: a record for an older survey of the project still counts until
// the landing page or the questionnaire reads the quiz and drops it. A record
// an earlier version of the app kept under the key of the survey is not seen
// until one of them moves it. The slug names the project only of the quizzes
// the app keeps one for; for any other the caller gives the project the API
// sent. A quiz without a known project, a storage that is refused and a
// record that cannot be read are all "not started". Nothing is written or
// removed.
export const hasStartedSurvey = (
  slug: string | undefined,
  local: TextStorage | undefined,
  projectId: string | undefined = getProjectId(slug),
  now: number = Date.now(),
): boolean => {
  if (projectId === undefined) return false;

  const state = parseStoredRecord(
    local?.getItem(getSessionStorageKey(projectId)) ?? null,
    { now },
  )?.state;

  if (!state || isSessionFinished(state)) return false;

  return (
    state.areCategoriesConfirmed ||
    state.entries.some((entry) => entry !== undefined)
  );
};
