import type { QuizDraft } from "@/types/quiz-draft";

import { removeConfigValue } from "./removeConfigValue";
import { setConfigValue } from "./setConfigValue";

// The category of an axis, and whether the axis names the group of that
// category ("Ta oś nazywa grupę"). A category the draft does not have
// leaves the draft unchanged; an axis without a category leads no group.
export const setAxisCategory = (
  draft: QuizDraft,
  axisId: string,
  categoryId: string | null,
  groupLead: boolean,
): QuizDraft => {
  if (
    categoryId !== null &&
    !draft.categories.some(({ id }) => id === categoryId)
  ) {
    return draft;
  }

  const ref = { entity: "axis", id: axisId } as const;
  const next = {
    ...draft,
    axes: draft.axes.map((axis) =>
      axis.id === axisId ? { ...axis, categoryId } : axis,
    ),
  };

  return groupLead && categoryId !== null
    ? setConfigValue(next, ref, "groupLead", true)
    : removeConfigValue(next, ref, "groupLead");
};
