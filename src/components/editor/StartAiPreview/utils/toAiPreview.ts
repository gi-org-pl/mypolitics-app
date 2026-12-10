import type { I18n } from "@lingui/core";

import type { QuizDraft } from "@/types/quiz-draft";
import type { ResultModuleType } from "@/types/results";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";
import { toAppOrientation } from "@/utils/quiz-draft/to-app/toAppOrientation";
import { getModuleTypeName } from "@/utils/result-modules/getModuleTypeName";

import {
  PREVIEW_ORIENTATIONS,
  PREVIEW_QUESTIONS,
} from "../StartAiPreview.constants";
import type { AiPreview } from "../StartAiPreview.types";

// What the preview shows of the quiz a reply became, in the quiz's main
// language: the orientations as the app draws them (name, colour, avatar),
// the questions' texts, and the modules by the names the glossary gives
// their types.
export const toAiPreview = (draft: QuizDraft, i18n: I18n): AiPreview => {
  const lang = draft.languages.default;

  return {
    title: readCopy(draft.copies, "title", lang, lang)?.trim() || undefined,
    orientations: draft.orientations
      .slice(0, PREVIEW_ORIENTATIONS)
      .map((orientation) => toAppOrientation(orientation, lang, lang)),
    moreOrientations: Math.max(
      0,
      draft.orientations.length - PREVIEW_ORIENTATIONS,
    ),
    questions: draft.questions
      .slice(0, PREVIEW_QUESTIONS)
      .map(({ copies }) => readCopy(copies, "text", lang, lang)?.trim() ?? ""),
    moreQuestions: Math.max(0, draft.questions.length - PREVIEW_QUESTIONS),
    modules: draft.resultModules.map(({ type }) =>
      getModuleTypeName(type as ResultModuleType, i18n),
    ),
  };
};
