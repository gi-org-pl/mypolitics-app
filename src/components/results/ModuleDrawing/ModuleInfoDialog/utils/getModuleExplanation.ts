import type { MessageDescriptor } from "@lingui/core";

import {
  RANKING_WITHOUT_VALUES_TEXT,
  RESULT_MODULE_GLOSSARY_ENTRY,
  SEPARATE_AXIS_TEXTS,
} from "@/constants/glossary";
import type { ResolvedModule } from "@/types/results";
import { findGlossaryEntry } from "@/utils/glossary/findGlossaryEntry";
import { isNumber } from "@/utils/number/isNumber";

import type { ResolvedModuleOf } from "../../ModuleDrawing.types";

const hasValues = (module: ResolvedModuleOf<"horizontal_bar">): boolean => {
  const entries =
    "categories" in module
      ? module.categories.flatMap((category) => category.entries)
      : module.entries;

  return entries.some(({ value }) => isNumber(value));
};

// What the dialog of a module says of its type: the words of the glossary,
// except for a ranking without a single percent, which has none to explain,
// and for axes whose sides are read separately.
export const getModuleExplanation = (
  module: ResolvedModule,
): MessageDescriptor | undefined => {
  if (module.type === "horizontal_bar" && !hasValues(module))
    return RANKING_WITHOUT_VALUES_TEXT;

  if (
    (module.type === "double_axis" || module.type === "multi_axis") &&
    module.axisScale === "separate"
  )
    return SEPARATE_AXIS_TEXTS[module.type];

  return findGlossaryEntry(RESULT_MODULE_GLOSSARY_ENTRY[module.type])?.text;
};
