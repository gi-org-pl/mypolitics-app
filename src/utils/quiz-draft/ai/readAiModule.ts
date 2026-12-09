import {
  RESULT_MODULE_COLUMNS,
  RESULT_MODULE_DEFAULTS,
  RESULT_MODULE_TYPES,
} from "@/constants/results";
import type { AiReplyContext } from "@/types/ai-authoring";
import type { ResultModuleDraft } from "@/types/quiz-draft";

import { mapAiRefs } from "./mapAiRefs";
import { quoteReplyValue } from "./quoteReplyValue";
import { readAiChoice } from "./readAiChoice";
import { readAiItem } from "./readAiItem";
import { readAiModuleValues } from "./readAiModuleValues";

// A result module of a reply as a module of the draft. Its type is required:
// a module of no type shows nothing.
export const readAiModule = (
  item: unknown,
  index: number,
  context: AiReplyContext,
): ResultModuleDraft | undefined => {
  const place = { list: "resultModules" as const, index };
  const module = readAiItem(item, place, context.problems);

  if (!module) return undefined;

  if (module.type === undefined || module.type === null) {
    context.problems.push({
      code: "invalid-field",
      place,
      field: "type",
      value: quoteReplyValue(module.type),
    });
  }

  return {
    id: context.createId(),
    type: readAiChoice(
      module.type,
      RESULT_MODULE_TYPES,
      RESULT_MODULE_TYPES[0],
      { place, field: "type" },
      context.problems,
    ),
    position: index,
    column: readAiChoice(
      module.column,
      RESULT_MODULE_COLUMNS,
      RESULT_MODULE_DEFAULTS.column,
      { place, field: "column" },
      context.problems,
    ),
    orientationIds: mapAiRefs(
      module.orientationIds,
      context.ids.orientations,
      "unknown-orientation",
      { place, field: "orientationIds" },
      context.problems,
    ),
    axisIds: mapAiRefs(
      module.axisIds,
      context.ids.axes,
      "unknown-axis",
      { place, field: "axisIds" },
      context.problems,
    ),
    values: readAiModuleValues(module.values, place, context),
  };
};
