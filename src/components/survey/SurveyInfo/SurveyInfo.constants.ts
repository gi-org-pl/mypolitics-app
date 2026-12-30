import type { SurveyPhase } from "@/types/survey";

// The phases with questions to come: there is progress to save, and there are
// checkpoints to choose about.
export const INFO_PHASES: readonly SurveyPhase[] = [
  "category-select",
  "questions",
  "checkpoints",
];

// How long a save made a moment ago stands out.
export const FRESH_SAVE_MS = 1800;
