import { RESULT_MODULE_REQUIREMENTS } from "@/constants/quiz-draft";
import type { QuizDraftIssue, ResultModuleDraft } from "@/types/quiz-draft";

// A result module that does not point at what its type needs - its
// orientations or its axes, also after one of them was deleted. A header
// without orientations has an issue of its own.
export const findModuleIssues = (
  module: ResultModuleDraft,
): QuizDraftIssue[] => {
  const needs = RESULT_MODULE_REQUIREMENTS[module.type];

  if (
    !needs ||
    (module.orientationIds.length >= needs.orientations &&
      module.axisIds.length >= needs.axes)
  ) {
    return [];
  }

  return [
    {
      code:
        module.type === "header" ? "header.orientations" : "module.references",
      tab: "results",
      entityId: module.id,
      blocking: true,
    },
  ];
};
