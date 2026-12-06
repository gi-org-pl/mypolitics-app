import { LABEL_KEY_PREFIX } from "@/constants/results";
import type { ResultModuleDraft } from "@/types/quiz-draft";
import { findModuleValue } from "@/utils/quiz-draft/keys/findModuleValue";
import { withModuleText } from "@/utils/quiz-draft/keys/withModuleText";

import type { CompassNameChange } from "../CompassNamesDialog.types";
import { readCompassNames } from "./readCompassNames";

// The names typed in one language that differ from the module's, each as
// the key to write and its texts in every language: the other languages
// are kept, and a name emptied in every language takes its key out.
export const toCompassNameChanges = (
  module: Pick<ResultModuleDraft, "values">,
  lang: string,
  names: Record<string, string>,
): CompassNameChange[] => {
  const saved = readCompassNames(module, lang);

  return Object.entries(names)
    .filter(([slot, text]) => text !== (saved[slot] ?? ""))
    .map(([slot, text]) => {
      const key = `${LABEL_KEY_PREFIX}${slot}`;

      return {
        key,
        value: withModuleText(findModuleValue(module, key), lang, text),
      };
    });
};
