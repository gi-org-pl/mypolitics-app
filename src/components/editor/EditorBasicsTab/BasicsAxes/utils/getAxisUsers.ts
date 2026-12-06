import type { I18n } from "@lingui/core";

import type { QuizDraft } from "@/types/quiz-draft";
import { getModuleName } from "@/utils/result-modules/getModuleName";

// The names of the result modules that show an axis, for the question
// before it is deleted: a module's own title, or the name of its type.
export const getAxisUsers = (
  draft: QuizDraft,
  axisId: string,
  i18n: I18n,
): string[] =>
  draft.resultModules
    .filter(({ axisIds }) => axisIds.includes(axisId))
    .map((module) => getModuleName(draft, module, i18n));
