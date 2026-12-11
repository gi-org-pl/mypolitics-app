import type { AiReplyPlace, AiReplyProblem } from "@/types/ai-authoring";

import { quoteReplyValue } from "./quoteReplyValue";

// A kind, type or column as a reply writes it: one of `known`, or `fallback`
// when the reply writes none. Anything else is a problem, and `fallback`
// stands in for it.
export const readAiChoice = <Value extends string>(
  value: unknown,
  known: readonly Value[],
  fallback: Value,
  where: { place: AiReplyPlace; field: string },
  problems: AiReplyProblem[],
): Value => {
  if (value === undefined || value === null) return fallback;
  if (known.includes(value as Value)) return value as Value;

  problems.push({
    code: "unknown-value",
    ...where,
    value: quoteReplyValue(value),
  });

  return fallback;
};
