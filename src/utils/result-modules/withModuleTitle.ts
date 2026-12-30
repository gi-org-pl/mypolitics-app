import type { I18n } from "@lingui/core";

import type { ResolvedModule } from "@/types/results";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

import { getModuleTypeName } from "./getModuleTypeName";
import { takesModuleTitle } from "./takesModuleTitle";

// A module as it is drawn: a type that takes a title and has none from its
// author is titled with the name of its type, the one the editor shows dimmed
// in the title field. Any other module is returned as it is.
export const withModuleTitle = (
  module: ResolvedModule,
  i18n: I18n,
): ResolvedModule =>
  takesModuleTitle(module.type) && toTrimmedText(module.title) === undefined
    ? { ...module, title: getModuleTypeName(module.type, i18n) }
    : module;
