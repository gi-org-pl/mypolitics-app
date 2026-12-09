import type { AiReplyProblem } from "@/types/ai-authoring";
import type { DraftList } from "@/types/quiz-draft";
import { isRecord } from "@/utils/object/isRecord";

import { quoteReplyValue } from "./quoteReplyValue";
import { readAiId } from "./readAiId";

// The ids a reply gives the items of a list, each with the new id it gets.
// An id used twice is a problem: what points at it would be ambiguous. An
// item without an id is left out - nothing can point at it.
export const collectAiIds = (
  items: readonly unknown[],
  list: DraftList,
  createId: () => string,
  problems: AiReplyProblem[],
): Map<string, string> => {
  const ids = new Map<string, string>();

  for (const [index, item] of items.entries()) {
    if (!isRecord(item) || item.id === undefined) continue;

    const id = readAiId(item.id);
    const place = { list, index };

    if (id === undefined) {
      problems.push({
        code: "invalid-field",
        place,
        field: "id",
        value: quoteReplyValue(item.id),
      });
    } else if (ids.has(id)) {
      problems.push({ code: "duplicate-id", place, field: "id", value: id });
    } else {
      ids.set(id, createId());
    }
  }

  return ids;
};
