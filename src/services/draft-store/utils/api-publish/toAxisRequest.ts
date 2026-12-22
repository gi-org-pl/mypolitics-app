import { EMPTY_API_TEXT } from "@/constants/draft-store";
import { APP_AXIS_TYPES } from "@/constants/quiz-draft";
import type { AxisDraft, CategoryDraft, QuizDraft } from "@/types/quiz-draft";
import type { ApiAxisRequest, ApiAxisType } from "@/types/survey-publish";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";

import { readFilledText } from "./readFilledText";
import { toTranslatableText } from "./toTranslatableText";

const FALLBACK_TYPE: ApiAxisType = "axis";

// An axis as the API takes it: its name in every language, its description
// in the default language only (the API's description has no translations),
// its category by id when that category is sent (`categories`), and its lead
// mark.
export const toAxisRequest = (
  axis: AxisDraft,
  categories: readonly CategoryDraft[],
  languages: QuizDraft["languages"],
): ApiAxisRequest => {
  const text = (key: string, lang: string) =>
    readFilledText(axis.copies, key, lang, languages.default);
  const name = text("name", languages.default);
  const isSentCategory = categories.some(({ id }) => id === axis.categoryId);

  return {
    id: axis.id,
    name: toTranslatableText(
      languages.supported,
      (lang) => text("name", lang) || EMPTY_API_TEXT,
    ),
    description:
      text("description", languages.default) || name || EMPTY_API_TEXT,
    type: Object.hasOwn(APP_AXIS_TYPES, axis.kind)
      ? (APP_AXIS_TYPES[axis.kind] as ApiAxisType)
      : FALLBACK_TYPE,
    ...(isSentCategory && axis.categoryId !== null
      ? { categoryId: axis.categoryId }
      : {}),
    isMain: readConfig("axis", axis.config, "groupLead") === true,
    positiveOrientations: axis.sides.end,
    negativeOrientations: axis.sides.start,
  };
};
