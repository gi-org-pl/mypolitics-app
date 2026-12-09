import type { NewAxisInput, QuizDraft } from "@/types/quiz-draft";

import { addListItem } from "./addListItem";
import { addToAxisSide } from "./addToAxisSide";
import { setCopyValue } from "./setCopyValue";

// A new axis at the end of the list, uncategorised, with what the author
// started it with. The id is the caller's, so that it can focus the axis.
export const addAxis = (
  draft: QuizDraft,
  id: string,
  { name, kind = "regular", side, orientationId }: NewAxisInput,
): QuizDraft => {
  let next = addListItem(draft, "axes", {
    id,
    kind,
    categoryId: null,
    sides: { start: [], end: [] },
    config: [],
    copies: [],
  });

  if (name) {
    next = setCopyValue(
      next,
      { entity: "axis", id },
      "name",
      draft.languages.default,
      name,
    );
  }
  if (side && orientationId) {
    next = addToAxisSide(next, id, side, orientationId);
  }

  return next;
};
