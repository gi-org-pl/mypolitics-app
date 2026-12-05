import type {
  ConfigPair,
  ConfigValue,
  QuizDraftEntity,
} from "@/types/quiz-draft";

import { findKeyDefinition } from "./findKeyDefinition";

// The value of a setting of an entity: the stored one, or the default of its
// key when it is not stored. A stored value is returned as it is; whether it
// may be written is `isValidKeyValue`'s question, asked when it is written.
export const readConfig = (
  entity: QuizDraftEntity,
  config: readonly ConfigPair[],
  key: string,
): ConfigValue | undefined =>
  config.find((pair) => pair.key === key)?.value ??
  findKeyDefinition(entity, key)?.default;
