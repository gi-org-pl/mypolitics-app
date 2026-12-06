import type { I18n } from "@lingui/core";

import type { QuizDraft } from "@/types/quiz-draft";
import type { ResultModuleType } from "@/types/results";
import { getModuleTypeName } from "@/utils/result-modules/getModuleTypeName";

// The names of the result modules that show an axis, for the question
// before it is deleted: a module's own title, or the name of its type.
export const getAxisUsers = (
  draft: QuizDraft,
  axisId: string,
  i18n: I18n,
): string[] =>
  draft.resultModules
    .filter(({ axisIds }) => axisIds.includes(axisId))
    .map(({ type, values }) => {
      const title = values.find(({ key }) => key === "title")?.value;
      const own =
        typeof title === "object" ? title[draft.languages.default] : title;

      return (
        String(own ?? "").trim() ||
        getModuleTypeName(type as ResultModuleType, i18n)
      );
    });
