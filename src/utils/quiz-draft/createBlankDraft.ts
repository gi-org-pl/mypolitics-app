import { DEFAULT_LANGUAGE } from "@/constants/common";
import { QUIZ_DRAFT_SCHEMA_VERSION } from "@/constants/quiz-draft";
import type { QuizDraft } from "@/types/quiz-draft";

// A quiz started "Samodzielnie": its title and nothing else, in the app's
// default language, so every tab opens on its empty state.
export const createBlankDraft = (id: string, title: string): QuizDraft => ({
  schemaVersion: QUIZ_DRAFT_SCHEMA_VERSION,
  id,
  revision: 0,
  status: "draft",
  languages: { default: DEFAULT_LANGUAGE, supported: [DEFAULT_LANGUAGE] },
  config: [],
  copies: title.trim()
    ? [{ key: "title", lang: DEFAULT_LANGUAGE, value: title }]
    : [],
  assets: [],
  orientations: [],
  categories: [],
  questions: [],
  axes: [],
  resultModules: [],
});
