import type { TextStorage } from "@/types/storage";
import { safely } from "@/utils/function/safely";
import { getProjectId } from "@/utils/survey/getProjectId";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { parseStoredRecord } from "./parseStoredRecord";
import { storedSessionSchema } from "./storedSessionSchema";

interface Storages {
  local: TextStorage | undefined; // where the progress is kept, for good
  tab?: TextStorage; // where an earlier version of the app kept it
}

// Whether the taker has begun the quiz of this slug and not left it for its
// result: the storage holds a record of the quiz's session that can be read,
// is the quiz's own, was changed within the last 30 days, and has an answer, a
// skipped question or the confirmed categories in it. The record is removed
// when the taker is sent to the result, so a finished quiz is not started.
// A record an earlier version of the app kept in the storage of the tab
// counts as well, until the questionnaire moves it.
//
// Nothing here has the quiz at hand, so the version of the quiz is not
// compared: a record for an older version still counts until the landing page
// or the questionnaire reads the quiz and drops it. A quiz the app does not
// know, a storage that is refused and a record that cannot be read are all
// "not started". Nothing is written or removed.
export const hasStartedSurvey = (
  slug: string | undefined,
  { local, tab }: Storages,
  now: number = Date.now(),
): boolean => {
  const projectId = getProjectId(slug);

  if (projectId === undefined) return false;

  const key = getSessionStorageKey(projectId);
  const state =
    parseStoredRecord(local?.getItem(key) ?? null, { surveyId: projectId, now })
      ?.state ??
    (() => {
      const { success, data } = storedSessionSchema.safeParse(
        safely<unknown>(() => JSON.parse(tab?.getItem(key) ?? "null"), null),
      );

      return success && data.state.surveyId === projectId
        ? data.state
        : undefined;
    })();

  if (!state) return false;

  return (
    state.areCategoriesConfirmed ||
    state.entries.some((entry) => entry !== undefined)
  );
};
