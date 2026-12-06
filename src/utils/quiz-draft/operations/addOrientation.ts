import type { OrientationFormValues } from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";

import { addListItem } from "./addListItem";
import { updateOrientation } from "./updateOrientation";

// Adds an orientation from its form, at the end of the list - so at the end
// of its kind, where the pool shows it. Only the fields that were filled in
// are written; the rest read as their keys' defaults.
export const addOrientation = (
  draft: QuizDraft,
  id: string,
  values: OrientationFormValues,
  lang: string,
): QuizDraft =>
  updateOrientation(
    addListItem(draft, "orientations", {
      id,
      kind: values.kind,
      linkedOrientationIds: [],
      config: [],
      copies: [],
    }),
    id,
    values,
    lang,
  );
