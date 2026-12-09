import type { AiReplyPlace, AiReplyProblem } from "@/types/ai-authoring";
import { isRecord } from "@/utils/object/isRecord";

import { quoteReplyValue } from "./quoteReplyValue";

// An item of a list of a reply, when it is an object; anything else in a
// list is a problem at its place.
export const readAiItem = (
  item: unknown,
  place: AiReplyPlace,
  problems: AiReplyProblem[],
): Record<string, unknown> | undefined => {
  if (isRecord(item)) return item;

  problems.push({ code: "invalid-field", place, value: quoteReplyValue(item) });

  return undefined;
};
