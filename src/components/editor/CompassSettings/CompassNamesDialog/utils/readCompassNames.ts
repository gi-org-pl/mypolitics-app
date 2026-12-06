import { LABEL_KEY_PREFIX } from "@/constants/results";
import type { ResultModuleDraft } from "@/types/quiz-draft";
import { readModuleText } from "@/utils/quiz-draft/keys/readModuleText";

import { getCompassNameSlots } from "./getCompassNameSlots";

// Every name of the map in one language, by its slot; empty when the module
// does not write it in that language.
export const readCompassNames = (
  module: Pick<ResultModuleDraft, "values">,
  lang: string,
): Record<string, string> =>
  Object.fromEntries(
    getCompassNameSlots().map((slot) => [
      slot,
      readModuleText(module, `${LABEL_KEY_PREFIX}${slot}`, lang),
    ]),
  );
