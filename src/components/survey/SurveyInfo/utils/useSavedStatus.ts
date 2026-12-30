import { useSyncExternalStore } from "react";

import type { Survey, SurveySession } from "@/types/survey";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { subscribeSurveyProgress } from "@/utils/survey/session/subscribeSurveyProgress";

import type { SavedStatus } from "../SurveyInfo.types";
import { getSavedStatus } from "./getSavedStatus";

// Whether the answers of the session are in the storage of the browser, kept
// up to date: also when another tab clears or replaces them.
export const useSavedStatus = (
  survey: Survey,
  session: SurveySession,
): SavedStatus =>
  useSyncExternalStore(
    subscribeSurveyProgress,
    () => getSavedStatus(survey, session, getSafeLocalStorage()),
    () => "waiting",
  );
