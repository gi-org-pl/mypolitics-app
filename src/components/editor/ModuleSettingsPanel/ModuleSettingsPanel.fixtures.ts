import type { I18n } from "@lingui/core";

import type { QuizDraft, ResultModuleDraft } from "@/types/quiz-draft";
import type { ResultModuleType } from "@/types/results";
import { toOrientationGroups } from "@/utils/editor/toOrientationGroups";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import type { ModuleSettingsPanelProps } from "./ModuleSettingsPanel.types";

const DESCRIPTION = {
  key: "description",
  value: { pl: "Jak liczymy ten wynik i co oznacza." },
};

// The sample quiz with the texts and numbers of the frames in its modules.
export const createSettingsDraft = (): QuizDraft => {
  const draft = createReadySampleQuiz();
  const values: Partial<Record<string, ResultModuleDraft["values"]>> = {
    header: [
      DESCRIPTION,
      { key: "label.link", value: { pl: "Program komitetu" } },
    ],
    horizontal_bar: [
      DESCRIPTION,
      { key: "visibleRows", value: 3 },
      { key: "label.empty", value: { pl: "Brak komitetów" } },
    ],
    single_axis: [DESCRIPTION, { key: "marker", value: 50 }],
    double_axis: [DESCRIPTION, { key: "marker", value: 50 }],
    multi_axis: [DESCRIPTION, { key: "marker", value: 50 }],
  };

  return {
    ...draft,
    resultModules: draft.resultModules.map((module) => ({
      ...module,
      values: values[module.type] ?? [DESCRIPTION],
    })),
  };
};

// The module of a type in a draft of the sample quiz.
export const findSettingsModule = (
  draft: QuizDraft,
  type: ResultModuleType,
): ResultModuleDraft =>
  draft.resultModules.find((module) => module.type === type) ??
  draft.resultModules[0];

// What the panel takes from a draft besides its module and the callbacks.
export const toSettingsData = (
  draft: QuizDraft,
  i18n: I18n,
): Pick<ModuleSettingsPanelProps, "lang" | "orientationGroups" | "axes"> => ({
  lang: draft.languages.default,
  orientationGroups: toOrientationGroups(draft, i18n),
  axes: draft.axes.map((axis) => ({
    id: axis.id,
    name:
      readCopy(
        axis.copies,
        "name",
        draft.languages.default,
        draft.languages.default,
      ) ?? "",
  })),
});
