import { MODULE_TEXT_MAX_LENGTH } from "@/constants/quiz-draft";
import type { AiReplyContext, AiReplyPlace } from "@/types/ai-authoring";
import type { ResultModuleDraft } from "@/types/quiz-draft";
import { isRecord } from "@/utils/object/isRecord";

import { quoteReplyValue } from "./quoteReplyValue";

type ModuleValue = ResultModuleDraft["values"][number];

// A value of a module: a text, a number, or a text per language.
const isModuleValue = (value: unknown): value is ModuleValue["value"] =>
  typeof value === "string" ||
  (typeof value === "number" && Number.isFinite(value)) ||
  (isRecord(value) &&
    Object.values(value).every((text) => typeof text === "string"));

const isTooLong = (value: ModuleValue["value"]) =>
  (typeof value === "object" ? Object.values(value) : [value]).some(
    (text) => typeof text === "string" && text.length > MODULE_TEXT_MAX_LENGTH,
  );

// The settings of a result module as a reply writes them: pairs of a key and
// a value. They are kept as they are, as the results configuration keeps
// them; a pair of another shape, or with a longer text than the API takes, is
// a problem.
export const readAiModuleValues = (
  value: unknown,
  place: AiReplyPlace,
  context: AiReplyContext,
): ModuleValue[] => {
  if (value === undefined || value === null) return [];

  const pairs = Array.isArray(value) ? value : [value];
  const values: ModuleValue[] = [];

  for (const pair of pairs) {
    if (
      isRecord(pair) &&
      typeof pair.key === "string" &&
      pair.key.trim() &&
      isModuleValue(pair.value)
    ) {
      if (isTooLong(pair.value))
        context.problems.push({
          code: "too-large",
          place,
          field: `values.${pair.key}`,
        });
      else values.push({ key: pair.key, value: pair.value });
    } else {
      context.problems.push({
        code: "invalid-field",
        place,
        field: "values",
        value: quoteReplyValue(pair),
      });
    }
  }

  return values;
};
