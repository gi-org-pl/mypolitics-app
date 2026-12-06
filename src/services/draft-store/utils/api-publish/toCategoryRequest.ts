import type { CategoryDraft, QuizDraft } from "@/types/quiz-draft";
import type { ApiCategoryRequest } from "@/types/survey-publish";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";

import { readFilledText } from "./readFilledText";
import { toTranslatableText } from "./toTranslatableText";

// A category as the API takes it. The API has no hidden mark, so it is packed
// with the name, as the app reads it back (`toSurveyCategory`).
export const toCategoryRequest = (
  category: CategoryDraft,
  languages: QuizDraft["languages"],
): ApiCategoryRequest => {
  const importance = readConfig("category", category.config, "importance");
  const isHidden = readConfig("category", category.config, "hidden") === true;

  return {
    id: category.id,
    name: toTranslatableText(languages.supported, (lang) =>
      JSON.stringify({
        name: readFilledText(category.copies, "name", lang, languages.default),
        ...(isHidden ? { isHidden } : {}),
      }),
    ),
    weight: typeof importance === "number" ? importance : 1,
  };
};
