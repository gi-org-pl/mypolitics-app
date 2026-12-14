import { APP_AXIS_TYPES } from "@/constants/quiz-draft";
import type { AxisDraft, CategoryDraft } from "@/types/quiz-draft";
import type {
  ApiAxisRequest,
  ApiAxisType,
  SurveyApiFeatures,
} from "@/types/survey-publish";

import { readFilledText } from "./readFilledText";
import { toEditorKeys } from "./toEditorKeys";

const FALLBACK_TYPE: ApiAxisType = "axis";

// An axis as the API takes it: its name and description as plain texts in
// the default language, the only one the API's fields hold. An API that has
// the editor's lists (`features`) also gets the axis's category by id, among
// the ones sent (`categories`), and its other keys - the texts in every
// language and the lead mark - in its lists.
export const toAxisRequest = (
  axis: AxisDraft,
  categories: readonly CategoryDraft[],
  defaultLang: string,
  features: SurveyApiFeatures,
): ApiAxisRequest => {
  const text = (key: string) =>
    readFilledText(axis.copies, key, defaultLang, defaultLang);
  const name = text("name");
  const isSentCategory = categories.some(({ id }) => id === axis.categoryId);

  return {
    id: axis.id,
    name,
    description: text("description") || name,
    type: Object.hasOwn(APP_AXIS_TYPES, axis.kind)
      ? (APP_AXIS_TYPES[axis.kind] as ApiAxisType)
      : FALLBACK_TYPE,
    positiveOrientations: axis.sides.end,
    negativeOrientations: axis.sides.start,
    ...(features.editorKeys && isSentCategory && axis.categoryId !== null
      ? { categoryId: axis.categoryId }
      : {}),
    ...(features.editorKeys ? toEditorKeys(axis) : {}),
  };
};
