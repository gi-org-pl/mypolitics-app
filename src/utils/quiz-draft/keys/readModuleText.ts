import type { ResultModuleDraft } from "@/types/quiz-draft";

import { findModuleValue } from "./findModuleValue";

// A text of a module in one language; empty when it is not written in it.
export const readModuleText = (
  module: Pick<ResultModuleDraft, "values">,
  key: string,
  lang: string,
): string => {
  const value = findModuleValue(module, key);

  return typeof value === "object" ? (value[lang] ?? "") : "";
};
