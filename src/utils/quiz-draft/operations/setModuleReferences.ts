import type { QuizDraft } from "@/types/quiz-draft";

import { updateResultModule } from "./updateResultModule";

// Sets what a result module points at - its orientations or its axes - in
// the given order. An id the draft does not have, and an id given twice
// after the first time, are left out.
export const setModuleReferences = (
  draft: QuizDraft,
  moduleId: string,
  list: "orientationIds" | "axisIds",
  ids: readonly string[],
): QuizDraft => {
  const known = new Set(
    (list === "orientationIds" ? draft.orientations : draft.axes).map(
      ({ id }) => id,
    ),
  );
  const kept = [...new Set(ids)].filter((id) => known.has(id));

  return updateResultModule(draft, moduleId, (module) => ({
    ...module,
    [list]: kept,
  }));
};
