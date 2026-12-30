import type { SurveyPhase } from "@/types/survey";

// The phases with questions to come: there is progress to save, and there are
// checkpoints to choose about.
export const INFO_PHASES: readonly SurveyPhase[] = [
  "category-select",
  "questions",
  "checkpoints",
];

// The caps of the line's 14px text sit one pixel above the middle of their
// line box, so an icon centred on the box hangs one pixel low beside them.
export const INFO_ICON_CLASS_NAME = "-translate-y-px";
