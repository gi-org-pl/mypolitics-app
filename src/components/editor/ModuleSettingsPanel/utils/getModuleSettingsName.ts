import type { I18n } from "@lingui/core";

import type { ResultModuleDraft } from "@/types/quiz-draft";
import type { ResultModuleType } from "@/types/results";
import { readModuleText } from "@/utils/quiz-draft/keys/readModuleText";
import { getModuleTypeName } from "@/utils/result-modules/getModuleTypeName";
import { isBlank } from "@/utils/text/isBlank";

// How the panel names a module where it asks about it: its title in the
// language the editor edits, or the name of its type.
export const getModuleSettingsName = (
  module: Pick<ResultModuleDraft, "type" | "values">,
  lang: string,
  i18n: I18n,
): string => {
  const title = readModuleText(module, "title", lang);

  return isBlank(title)
    ? getModuleTypeName(module.type as ResultModuleType, i18n)
    : title.trim();
};
