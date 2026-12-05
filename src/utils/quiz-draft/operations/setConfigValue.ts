import type {
  ConfigValue,
  DraftEntityRef,
  QuizDraft,
} from "@/types/quiz-draft";
import { findKeyDefinition } from "@/utils/quiz-draft/keys/findKeyDefinition";
import { isValidKeyValue } from "@/utils/quiz-draft/keys/isValidKeyValue";

import { setAnswerStep } from "./setAnswerStep";
import { setAnswerWeight } from "./setAnswerWeight";
import { updateEntityKeys } from "./updateEntityKeys";

// Writes a setting of an entity. A key its table does not list, or a value
// the key would not accept, is refused: the draft comes back unchanged, and
// the field that offered it shows its own error. An answer's weight and step
// are written with `setAnswerWeight` and `setAnswerStep`.
export const setConfigValue = (
  draft: QuizDraft,
  ref: DraftEntityRef,
  key: string,
  value: ConfigValue,
): QuizDraft => {
  // An answer's weight and step decide what its effects are worth: they go
  // through the operations that keep the effects in line.
  if (ref.entity === "answer" && key === "weight") {
    return typeof value === "number"
      ? setAnswerWeight(draft, ref.questionId, ref.id, value)
      : draft;
  }

  if (ref.entity === "answer" && key === "step") {
    return typeof value === "string"
      ? setAnswerStep(draft, ref.questionId, ref.id, value)
      : draft;
  }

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
