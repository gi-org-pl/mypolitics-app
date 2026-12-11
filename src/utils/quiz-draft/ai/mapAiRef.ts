import type {
  AiReplyPlace,
  AiReplyProblem,
  AiReplyProblemCode,
} from "@/types/ai-authoring";

import { quoteReplyValue } from "./quoteReplyValue";
import { readAiId } from "./readAiId";

// A single reference as a reply writes it, as the new id it points at; none
// written is `null`. A reference to an id the reply does not have is a
// problem of `code`.
export const mapAiRef = (
  value: unknown,
  ids: ReadonlyMap<string, string>,
  code: AiReplyProblemCode,
  where: { place: AiReplyPlace; field: string },
  problems: AiReplyProblem[],
): string | null => {
  if (value === undefined || value === null) return null;

  const id = readAiId(value);
  const target = id === undefined ? undefined : ids.get(id);

  if (target === undefined) {
    problems.push({ code, ...where, value: quoteReplyValue(value) });

    return null;
  }

  return target;
};
