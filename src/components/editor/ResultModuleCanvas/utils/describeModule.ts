import type { I18n } from "@lingui/core";

import type { ResultModule } from "@/types/results";
import { getModuleTypeName } from "@/utils/result-modules/getModuleTypeName";
import { takesModuleTitle } from "@/utils/result-modules/takesModuleTitle";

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
  const typeName = getModuleTypeName(module.type, i18n);
  const texts = MISSING_TEXTS[getMissingKind(module.type)];

  return {
    typeName,
    name: module.copies.title?.trim() || typeName,
    hasTitleField: takesModuleTitle(module.type),
    notice: i18n._(texts.notice),
    emptyText: i18n._(texts.empty),
  };
};
