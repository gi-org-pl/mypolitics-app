import { AI_KEYS } from "@/constants/ai-authoring";
import type { AiReplyContext, AiReplyPlace } from "@/types/ai-authoring";
import type { ConfigPair, Copy, QuizDraftEntity } from "@/types/quiz-draft";
import { isRecord } from "@/utils/object/isRecord";
import { findKeyDefinition } from "@/utils/quiz-draft/keys/findKeyDefinition";
import { isValidKeyValue } from "@/utils/quiz-draft/keys/isValidKeyValue";

import { quoteReplyValue } from "./quoteReplyValue";

const isPlainValue = (value: unknown): value is ConfigPair["value"] =>
  typeof value === "string" ||
  typeof value === "number" ||
  typeof value === "boolean";

// One pair of `config` or `copies` as a reply writes it, sorted into the list
// its key's table names - so a pair in the wrong list still lands right. A
// copy without a language is in the quiz's default one. A key a reply may not
// write (`AI_KEYS`), or no table knows, is skipped and counted; a value its key would
// not take, or a pair with no key, is a problem. Nothing is answered for
// either.
export const readAiPair = (
  entity: QuizDraftEntity,
  pair: unknown,
  where: { place?: AiReplyPlace; list: "config" | "copies" },
  context: AiReplyContext,
):
  | { list: "config"; pair: ConfigPair }
  | { list: "copies"; copy: Copy }
  | undefined => {
  const { place, list } = where;

  if (!isRecord(pair) || typeof pair.key !== "string" || !pair.key.trim()) {
    context.problems.push({
      code: "invalid-field",
      place,
      field: list,
      value: quoteReplyValue(pair),
    });

    return undefined;
  }

  const { key, value } = pair;
  const definition = findKeyDefinition(entity, key);

  if (!(definition && AI_KEYS[entity].includes(key))) {
    context.skipped.count += 1;

    return undefined;
  }

  if (!(isPlainValue(value) && isValidKeyValue(definition, value))) {
    context.problems.push({
      code: definition.kind === "choice" ? "unknown-value" : "invalid-field",
      place,
      field: key,
      value: quoteReplyValue(value),
    });

    return undefined;
  }

  if (definition.list === "config") {
    return { list: "config", pair: { key, value } };
  }

  const lang = pair.lang ?? context.lang;

  if (typeof lang !== "string" || lang.trim().length < 2) {
    context.problems.push({
      code: "invalid-field",
      place,
      field: `${key}.lang`,
      value: quoteReplyValue(lang),
    });

    return undefined;
  }

  return { list: "copies", copy: { key, lang, value: value as string } };
};
