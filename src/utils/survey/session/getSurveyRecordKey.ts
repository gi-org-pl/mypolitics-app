import type { Survey } from "@/types/survey";

import { getSessionStorageKey } from "./getSessionStorageKey";

// The key the progress of a quiz is kept under: that of the quiz's project,
// so that the start buttons, which know the project from the slug or from the
// API, find it. A new survey of the same project finds the record too, and
// drops it (`parseStoredRecord`). A quiz without a project is known by its
// own identifier.
export const getSurveyRecordKey = ({
  id,
  projectId,
}: Pick<Survey, "id" | "projectId">): string =>
  getSessionStorageKey(projectId ?? id);
