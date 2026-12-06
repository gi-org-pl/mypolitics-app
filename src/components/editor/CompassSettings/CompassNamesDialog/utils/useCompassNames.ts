import { useState } from "react";

import type { ResultModuleDraft } from "@/types/quiz-draft";
import type { NolanQuadrantKey } from "@/types/results";

import type {
  CompassNameChange,
  CompassNameLevel,
} from "../CompassNamesDialog.types";
import { readCompassNames } from "./readCompassNames";
import { toCompassNameChanges } from "./toCompassNameChanges";

// The names being typed in the dialog, kept apart from the module until
// they are saved; the level whose names it shows (moderate first); and the
// corner whose names were last focused, which the small map marks.
export const useCompassNames = (
  module: Pick<ResultModuleDraft, "values">,
  lang: string,
) => {
  const [names, setNames] = useState(() => readCompassNames(module, lang));
  const [level, setLevel] = useState<CompassNameLevel>("moderate");
  const [activeCorner, setActiveCorner] = useState<NolanQuadrantKey>();

  return {
    names,
    level,
    activeCorner,
    setLevel,
    setActiveCorner,
    setName: (slot: string, text: string) =>
      setNames((current) => ({ ...current, [slot]: text })),
    toChanges: (): CompassNameChange[] =>
      toCompassNameChanges(module, lang, names),
  };
};
