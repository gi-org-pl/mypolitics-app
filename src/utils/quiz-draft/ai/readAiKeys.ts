import type { AiReplyContext, AiReplyPlace } from "@/types/ai-authoring";
import type {
  ConfigPair,
  Copy,
  KeyLists,
  QuizDraftEntity,
} from "@/types/quiz-draft";

import { quoteReplyValue } from "./quoteReplyValue";
import { readAiPair } from "./readAiPair";

const LISTS = ["config", "copies"] as const;

// The settings and texts of an entity as a reply writes them, each in the
// list its key belongs to. Of two pairs with one key (and, for a text, one
// language) the later wins.
export const readAiKeys = (
  entity: QuizDraftEntity,
  item: Record<string, unknown>,
  place: AiReplyPlace | undefined,
  context: AiReplyContext,
): KeyLists => {
  const config = new Map<string, ConfigPair>();
  const copies = new Map<string, Copy>();

  for (const list of LISTS) {
    const pairs = item[list];

    if (pairs === undefined || pairs === null) continue;

    if (!Array.isArray(pairs)) {
      context.problems.push({
        code: "invalid-field",
        place,
        field: list,
        value: quoteReplyValue(pairs),
      });
      continue;
    }

    for (const each of pairs) {
      const read = readAiPair(entity, each, { place, list }, context);

      if (read?.list === "config") config.set(read.pair.key, read.pair);
      if (read?.list === "copies") {
        copies.set(`${read.copy.key}\n${read.copy.lang}`, read.copy);
      }
    }
  }

  return { config: [...config.values()], copies: [...copies.values()] };
};
