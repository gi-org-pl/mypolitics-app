import type { I18n } from "@lingui/core";

import { RESULT_MODULE_GLOSSARY_ENTRY } from "@/constants/glossary";
import { RESULT_MODULE_KEYS } from "@/constants/results";
import type { ResultModule } from "@/types/results";
import { findGlossaryEntry } from "@/utils/glossary/findGlossaryEntry";

import { MISSING_TEXTS } from "../ResultModuleCanvas.constants";
import type { ModuleDescription } from "../ResultModuleCanvas.types";
import { getMissingKind } from "./getMissingKind";

// How the canvas speaks of a module: the name of its type ("Ranking"), its
// own name (its title, or the type's), whether its title is typed in place,
// and what it says when it points at nothing yet.
export const describeModule = (
  module: ResultModule,
  i18n: I18n,
): ModuleDescription => {
  const term = findGlossaryEntry(
    RESULT_MODULE_GLOSSARY_ENTRY[module.type],
  )?.term;
  const typeName = term ? i18n._(term) : module.type;
  const texts = MISSING_TEXTS[getMissingKind(module.type)];

  return {
    typeName,
    name: module.copies.title?.trim() || typeName,
    hasTitleField:
      Object.hasOwn(RESULT_MODULE_KEYS, module.type) &&
      (RESULT_MODULE_KEYS[module.type] as readonly string[]).includes("title"),
    notice: i18n._(texts.notice),
    emptyText: i18n._(texts.empty),
  };
};
