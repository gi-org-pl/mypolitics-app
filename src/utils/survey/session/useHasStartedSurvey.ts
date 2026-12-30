import { useSyncExternalStore } from "react";

import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";

import { hasStartedSurvey } from "./hasStartedSurvey";
import { subscribeSurveyProgress } from "./subscribeSurveyProgress";

// Whether the taker is partway through the quiz of this project, in this tab or
// any other, kept up to date. The progress is in the storage of the browser,
// which the prerender cannot see, so the answer is "no" on the server and
// while the browser hydrates the prerendered HTML, and the real one follows in
// the next render: the start of a quiz first looks as the prerender drew it,
// and the continue state comes after.
export const useHasStartedSurvey = (projectId?: string): boolean =>
  useSyncExternalStore(
    subscribeSurveyProgress,
    () => hasStartedSurvey(projectId, getSafeLocalStorage()),
    () => false,
  );
