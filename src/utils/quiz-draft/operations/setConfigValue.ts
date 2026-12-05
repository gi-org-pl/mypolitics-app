import type {
  ConfigValue,
  DraftEntityRef,
  QuizDraft,
} from "@/types/quiz-draft";
import { findKeyDefinition } from "@/utils/quiz-draft/keys/findKeyDefinition";
import { isValidKeyValue } from "@/utils/quiz-draft/keys/isValidKeyValue";

import { updateEntityKeys } from "./updateEntityKeys";

// Writes a setting of an entity. A key its table does not list, or a value
// the key would not accept, is refused: the draft comes back unchanged, and
// the field that offered it shows its own error.
export const setConfigValue = (
  draft: QuizDraft,
  ref: DraftEntityRef,
  key: string,
  value: ConfigValue,
): QuizDraft => {
  const definition = findKeyDefinition(ref.entity, key);

  if (
    !definition ||
    definition.list !== "config" ||
    !isValidKeyValue(definition, value)
  ) {
    return draft;
  }

  return updateEntityKeys(draft, ref, (lists) => ({
    ...lists,
    config: [
      ...lists.config.filter((pair) => pair.key !== key),
      { key, value },
    ],
  }));
};
