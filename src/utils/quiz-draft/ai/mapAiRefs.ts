import type {
  AiReplyPlace,
  AiReplyProblem,
  AiReplyProblemCode,
} from "@/types/ai-authoring";

import { quoteReplyValue } from "./quoteReplyValue";
import { readAiId } from "./readAiId";

// A list of references as a reply writes it, as the new ids they point at,
// each once. A reference to an id the reply does not have is a problem of
// `code`; a value that is not a list, of the field.
export const mapAiRefs = (
  value: unknown,
  ids: ReadonlyMap<string, string>,
  code: AiReplyProblemCode,
  where: { place: AiReplyPlace; field: string },
  problems: AiReplyProblem[],
): string[] => {
  if (value === undefined || value === null) return [];

  if (!Array.isArray(value)) {
    problems.push({
      code: "invalid-field",
      ...where,
      value: quoteReplyValue(value),
    });

    return [];
  }

  const mapped: string[] = [];

  for (const each of value) {
    const id = readAiId(each);
    const target = id === undefined ? undefined : ids.get(id);

    if (target === undefined) {
      problems.push({ code, ...where, value: quoteReplyValue(each) });
    } else if (!mapped.includes(target)) {
      mapped.push(target);
    }
  }

  return mapped;
};
