import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { OrientationUses } from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";
import { getModuleName } from "@/utils/result-modules/getModuleName";

// Where an orientation of the draft is used, for the question before it is
// deleted: the questions and answers it is an effect of, the axes that hold
// it at an end (by name, in the language the editor edits) and the result
// modules that show it.
export const getOrientationUses = (
  draft: QuizDraft,
  orientationId: string,
  i18n: I18n,
): OrientationUses => {
  const lang = draft.languages.default;
  const answers = draft.questions.map(
    (question) =>
      question.answers.filter(({ effects }) =>
        effects.some((effect) => effect.orientationId === orientationId),
      ).length,
  );

  return {
    questions: answers.filter((count) => count > 0).length,
    answers: answers.reduce((sum, count) => sum + count, 0),
    axes: draft.axes
      .filter(({ sides }) =>
        [...sides.start, ...sides.end].includes(orientationId),
      )
      .map(
        ({ copies }) =>
          readCopy(copies, "name", lang, lang)?.trim() ||
          i18n._(msg`bez nazwy`),
      ),
    modules: draft.resultModules
      .filter(({ orientationIds }) => orientationIds.includes(orientationId))
      .map((module) => getModuleName(draft, module, i18n)),
  };
};
