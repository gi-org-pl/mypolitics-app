import { useState, useSyncExternalStore } from "react";

import type { Survey, SurveySession } from "@/types/survey";
import { canWriteStorage } from "@/utils/storage/canWriteStorage";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { subscribeSurveyProgress } from "@/utils/survey/session/subscribeSurveyProgress";

import { isProgressSaved } from "./isProgressSaved";

// Whether the answers of the session are kept by the browser, up to date also
// when another tab clears or replaces them. Before the first answer there may
// be no record to read back, so then it is whether the browser takes a write.
export const useIsProgressSaved = (
  survey: Survey,
  session: SurveySession,
): boolean => {
  const [canWrite] = useState(() => canWriteStorage(getSafeLocalStorage()));

  return useSyncExternalStore(
    subscribeSurveyProgress,
    () =>
      session.entries.length === 0
        ? canWrite
        : isProgressSaved(survey, session, getSafeLocalStorage()),
    () => false,
  );
};
