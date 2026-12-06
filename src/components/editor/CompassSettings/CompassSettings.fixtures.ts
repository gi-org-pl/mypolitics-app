import type { QuizDraft, ResultModuleDraft } from "@/types/quiz-draft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import type { CompassSettingsAxis } from "./CompassSettings.types";

// The names of the V8 frame of the names editor, at the moderate level.
const NAMES: ResultModuleDraft["values"] = [
  { key: "label.centre", value: { pl: "Centrum" } },
  { key: "label.topLeftModerate", value: { pl: "Miasto pieszych · Ostrożne" } },
  { key: "label.topLeftModerateShort", value: { pl: "Ostroż" } },
  { key: "label.topRightModerate", value: { pl: "Miasto pieszych · Śmiałe" } },
  { key: "label.topRightModerateShort", value: { pl: "Śmiałe" } },
  {
    key: "label.bottomLeftModerate",
    value: { pl: "Miasto kierowców · Ostrożne" },
  },
  { key: "label.bottomLeftModerateShort", value: { pl: "Ostroż" } },
  {
    key: "label.bottomRightModerate",
    value: { pl: "Miasto kierowców · Śmiałe", en: "Drivers' city · Bold" },
  },
  { key: "label.bottomRightModerateShort", value: { pl: "Śmiałe" } },
  { key: "description", value: { pl: "Jak liczymy ten wynik i co oznacza." } },
];

// The sample quiz with the names of the frames in its compass.
export const createCompassDraft = (): QuizDraft => {
  const draft = createReadySampleQuiz();

  return {
    ...draft,
    resultModules: draft.resultModules.map((module) =>
      module.type === "nolan_chart" ? { ...module, values: NAMES } : module,
    ),
  };
};

// The compass of a draft of the sample quiz.
export const findCompassModule = (draft: QuizDraft): ResultModuleDraft =>
  draft.resultModules.find((module) => module.type === "nolan_chart") ??
  draft.resultModules[0];

// The axes of a draft as the settings take them.
export const toCompassAxes = (draft: QuizDraft): CompassSettingsAxis[] =>
  draft.axes.map((axis) => ({
    id: axis.id,
    kind: axis.kind,
    name:
      readCopy(
        axis.copies,
        "name",
        draft.languages.default,
        draft.languages.default,
      ) ?? "",
  }));
