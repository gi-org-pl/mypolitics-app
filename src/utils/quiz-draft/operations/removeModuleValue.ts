import type { QuizDraft } from "@/types/quiz-draft";

import { updateResultModule } from "./updateResultModule";

// Removes a value of a result module, so that the module reads it as its
// key's default - or, for a text, says what it does by itself.
export const removeModuleValue = (
  draft: QuizDraft,
  moduleId: string,
  key: string,
): QuizDraft =>
  updateResultModule(draft, moduleId, (module) => ({
    ...module,
    values: module.values.filter((pair) => pair.key !== key),
  }));
