import { RESULT_MODULE_DEFAULTS } from "@/constants/results";
import type { ResultModuleDraft } from "@/types/quiz-draft";
import type { ResultModuleType } from "@/types/results";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";

// A new module of a type, as "Dodaj moduł" adds it: in the default column,
// pointing at nothing yet and with no values, so that every key reads its
// default from the key table.
export const toNewModule = (
  type: ResultModuleType,
): Omit<ResultModuleDraft, "position"> => ({
  id: createDraftId(),
  type,
  column: RESULT_MODULE_DEFAULTS.column,
  orientationIds: [],
  axisIds: [],
  values: [],
});
