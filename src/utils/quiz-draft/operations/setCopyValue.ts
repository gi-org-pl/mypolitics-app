import type { DraftEntityRef, QuizDraft } from "@/types/quiz-draft";
import { findKeyDefinition } from "@/utils/quiz-draft/keys/findKeyDefinition";
import { isValidKeyValue } from "@/utils/quiz-draft/keys/isValidKeyValue";

import { updateEntityKeys } from "./updateEntityKeys";

// Writes a text of an entity in one language. A key its table does not list,
// or a text the key would not accept (over its length limit), is refused.
export const setCopyValue = (
  draft: QuizDraft,
  ref: DraftEntityRef,
  key: string,
  lang: string,
  value: string,
): QuizDraft => {
  const definition = findKeyDefinition(ref.entity, key);

  if (
    !definition ||
    definition.list !== "copies" ||
    !isValidKeyValue(definition, value)
  ) {
    return draft;
  }

  return updateEntityKeys(draft, ref, (lists) => ({
    ...lists,
    copies: [
      ...lists.copies.filter(
        (copy) => !(copy.key === key && copy.lang === lang),
      ),
      { key, lang, value },
    ],
  }));
};
