import { APP_AXIS_TYPES } from "@/constants/quiz-draft";
import type { AxisDraft, CategoryDraft } from "@/types/quiz-draft";
import type { ApiAxisRequest, ApiAxisType } from "@/types/survey-publish";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";

import { readFilledText } from "./readFilledText";

const FALLBACK_TYPE: ApiAxisType = "axis";

// An axis as the API takes it, in the default language only: the API's axis
// has no translations. The category and the lead mark are packed with the
// name, as the app reads them back (`toSurveyAxis`); the category goes by its
// name, the only way the app matches it. `categories` are the ones sent.
export const toAxisRequest = (
  axis: AxisDraft,
  categories: readonly CategoryDraft[],
  defaultLang: string,
): ApiAxisRequest => {
  const text = (copies: AxisDraft["copies"], key: string) =>
    readFilledText(copies, key, defaultLang, defaultLang);
  const name = text(axis.copies, "name");
  const category = categories.find(({ id }) => id === axis.categoryId);
  const isMain = readConfig("axis", axis.config, "groupLead") === true;

  return {
    id: axis.id,
    name: JSON.stringify({
      name: name || undefined,
      category:
        category === undefined
          ? undefined
          : text(category.copies, "name") || undefined,
      isMain: isMain || undefined,
    }),
    description: text(axis.copies, "description") || name,
    type: Object.hasOwn(APP_AXIS_TYPES, axis.kind)
      ? (APP_AXIS_TYPES[axis.kind] as ApiAxisType)
      : FALLBACK_TYPE,
    positiveOrientations: axis.sides.end,
    negativeOrientations: axis.sides.start,
  };
};
