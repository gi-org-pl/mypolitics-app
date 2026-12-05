import type {
  ConfigPair,
  Copy,
  QuizDraftEntity,
  QuizDraftNotice,
} from "@/types/quiz-draft";

import { findKeyDefinition } from "@/utils/quiz-draft/keys/findKeyDefinition";
import { isValidKeyValue } from "@/utils/quiz-draft/keys/isValidKeyValue";

// Reports the keys of an entity that its table does not know, and the values
// its table would not accept. Both are kept as they are: an unknown key may
// come from a newer app, and an imported value (a colour in an old format)
// is still what the quiz holds. Validation decides what blocks sending.
export const reportKeys = (
  entity: QuizDraftEntity,
  lists: { config: readonly ConfigPair[]; copies: readonly Copy[] },
  path: string,
  notices: QuizDraftNotice[],
): void => {
  for (const { key, value } of [...lists.config, ...lists.copies]) {
    const definition = findKeyDefinition(entity, key);

    if (!definition) {
      notices.push({ code: "unknown-key", path: `${path}.${key}` });
    } else if (!isValidKeyValue(definition, value)) {
      notices.push({ code: "invalid-value", path: `${path}.${key}` });
    }
  }
};
