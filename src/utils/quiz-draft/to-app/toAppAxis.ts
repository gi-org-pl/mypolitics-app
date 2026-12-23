import { APP_AXIS_TYPES } from "@/constants/quiz-draft";
import type { AxisDraft, CategoryDraft } from "@/types/quiz-draft";
import type { SurveyAxis } from "@/types/survey";

import { readSetting } from "./readSetting";
import { readText } from "./readText";

// An axis of the draft as the app's axis, in one language: the start is the
// negative side, the end the positive one, and the category is given by its
// id and its name.
export const toAppAxis = (
  axis: AxisDraft,
  categories: readonly CategoryDraft[],
  lang: string,
  defaultLang: string,
): SurveyAxis => {
  const category = categories.find(({ id }) => id === axis.categoryId);

  return {
    id: axis.id,
    name: readText(axis.copies, "name", lang, defaultLang),
    type: Object.hasOwn(APP_AXIS_TYPES, axis.kind)
      ? APP_AXIS_TYPES[axis.kind]
      : axis.kind,
    description: readText(axis.copies, "description", lang, defaultLang),
    negativeOrientationIds: axis.sides.start,
    positiveOrientationIds: axis.sides.end,
    categoryId: category?.id,
    categoryName:
      category && readText(category.copies, "name", lang, defaultLang),
    isMain: readSetting<boolean>(axis.config, "groupLead", "boolean") ?? false,
  };
};
