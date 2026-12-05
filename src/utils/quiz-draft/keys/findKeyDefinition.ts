import { QUIZ_DRAFT_KEYS } from "@/constants/quiz-draft";
import type {
  QuizDraftEntity,
  QuizDraftKeyDefinition,
  QuizDraftKeyTable,
} from "@/types/quiz-draft";

const WILDCARD = ".*";

// The definition of a key of an entity: listed by its full name, or covered by
// a row ending with `.*` (`avatar.part.*` covers `avatar.part.hair`).
export const findKeyDefinition = (
  entity: QuizDraftEntity,
  key: string,
  tables: Record<QuizDraftEntity, QuizDraftKeyTable> = QUIZ_DRAFT_KEYS,
): QuizDraftKeyDefinition | undefined => {
  const table = tables[entity];

  // Own rows only: `constructor` or `__proto__` are not keys of a table.
  if (Object.hasOwn(table, key)) {
    return table[key];
  }

  const prefixed = Object.keys(table).find((name) => {
    // `avatar.part.*` covers every key that starts with `avatar.part.`
    const prefix = name.slice(0, -1);

    return (
      name.endsWith(WILDCARD) &&
      key.startsWith(prefix) &&
      key.length > prefix.length
    );
  });

  return prefixed ? table[prefixed] : undefined;
};
