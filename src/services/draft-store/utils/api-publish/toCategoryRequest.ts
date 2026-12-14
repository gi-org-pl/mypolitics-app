import type { CategoryDraft, QuizDraft } from "@/types/quiz-draft";
import type {
  ApiCategoryRequest,
  SurveyApiFeatures,
} from "@/types/survey-publish";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";

import { readFilledText } from "./readFilledText";
import { toEditorKeys } from "./toEditorKeys";
import { toTranslatableText } from "./toTranslatableText";

// The keys sent in fields of their own.
const COVERED_KEYS = { config: ["importance"], copies: ["name"] };

// A category as the API takes it: its name as a plain text in every
// language, its importance as the weight. The other keys, such as the hidden
// mark, go in its lists to an API that has them (`features`).
export const toCategoryRequest = (
  category: CategoryDraft,
  languages: QuizDraft["languages"],
  features: SurveyApiFeatures,
): ApiCategoryRequest => {
  const importance = readConfig("category", category.config, "importance");

  return {
    id: category.id,
    name: toTranslatableText(languages.supported, (lang) =>
      readFilledText(category.copies, "name", lang, languages.default),
    ),
    weight: typeof importance === "number" ? importance : 1,
    ...(features.editorKeys ? toEditorKeys(category, COVERED_KEYS) : {}),
  };
};
