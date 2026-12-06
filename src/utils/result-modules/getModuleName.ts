import type { I18n } from "@lingui/core";

import type { QuizDraft, ResultModuleDraft } from "@/types/quiz-draft";
import type { ResultModuleType } from "@/types/results";

import { getModuleTypeName } from "./getModuleTypeName";

// A result module of a draft as a question about deleting what it shows
// names it: its own title in the quiz's default language, or the name of its
// type ("Kompas", "Ranking").
export const getModuleName = (
  draft: QuizDraft,
  { type, values }: ResultModuleDraft,
  i18n: I18n,
): string => {
  const title = values.find(({ key }) => key === "title")?.value;
  const own =
    typeof title === "object" ? title[draft.languages.default] : title;

  return (
    String(own ?? "").trim() ||
    getModuleTypeName(type as ResultModuleType, i18n)
  );
};
