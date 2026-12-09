import type { TextStorage } from "@/types/storage";
import { getProjectId } from "@/utils/survey/getProjectId";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { storedSessionSchema } from "./storedSessionSchema";

// Whether the taker has begun the quiz of this slug and not left it for its
// result: the storage of the tab holds a record of the quiz's session that
// can be read, is the quiz's own, and has an answer, a skipped question or the
// confirmed categories in it. The record is removed when the taker is sent to
// the result, so a finished quiz is not started. A quiz the app does not
// know, a storage that is refused and a record that cannot be read are all
// "not started".
export const hasStartedSurvey = (
  slug: string | undefined,
  storage: TextStorage | undefined,
): boolean => {
  const projectId = getProjectId(slug);

  if (projectId === undefined || !storage) return false;

  let stored: unknown;

  try {
    stored = JSON.parse(
      storage.getItem(getSessionStorageKey(projectId)) ?? "null",
    );
  } catch {
    return false;
  }

  const { success, data } = storedSessionSchema.safeParse(stored);

  if (!success || data.state.surveyId !== projectId) return false;

  const { entries, areCategoriesConfirmed } = data.state;

  return areCategoriesConfirmed || entries.some((entry) => entry !== undefined);
};
