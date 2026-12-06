import type { QuizDraft, ResultModuleDraftValue } from "@/types/quiz-draft";
import { findModuleKeyDefinition } from "@/utils/quiz-draft/keys/findModuleKeyDefinition";
import { isValidModuleValue } from "@/utils/quiz-draft/keys/isValidModuleValue";

import { updateResultModule } from "./updateResultModule";

// Writes a value of a result module. A key the module's type does not read,
// or a value the key would not accept, is refused: the draft comes back
// unchanged, and the field that offered it shows its own error.
export const setModuleValue = (
  draft: QuizDraft,
  moduleId: string,
  key: string,
  value: ResultModuleDraftValue,
): QuizDraft =>
  updateResultModule(draft, moduleId, (module) => {
    const definition = findModuleKeyDefinition(module.type, key);

    if (!definition || !isValidModuleValue(definition, value)) return module;

    return {
      ...module,
      values: [
        ...module.values.filter((pair) => pair.key !== key),
        { key, value },
      ],
    };
  });
