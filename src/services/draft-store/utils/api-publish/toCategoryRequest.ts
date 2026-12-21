import { EMPTY_API_TEXT } from "@/constants/draft-store";
import type { CategoryDraft, QuizDraft } from "@/types/quiz-draft";
import type { ApiCategoryRequest } from "@/types/survey-publish";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";

import { readFilledText } from "./readFilledText";
import { toTranslatableText } from "./toTranslatableText";

// A category as the API takes it: its name in every language, its importance
// as the weight and its hidden mark.
export const toCategoryRequest = (
  category: CategoryDraft,
  languages: QuizDraft["languages"],
): ApiCategoryRequest => {
  const importance = readConfig("category", category.config, "importance");

  return {
    id: category.id,
    name: toTranslatableText(
      languages.supported,
      (lang) =>
        readFilledText(category.copies, "name", lang, languages.default) ||
        EMPTY_API_TEXT,
    ),
    weight: typeof importance === "number" ? importance : 1,
    isHidden: readConfig("category", category.config, "hidden") === true,
  };
};
