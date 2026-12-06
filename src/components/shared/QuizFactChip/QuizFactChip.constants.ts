import type { QuizFactChipTone } from "./QuizFactChip.types";

// The hairline and the text of the chip on each surface.
export const TONE_CLASS_NAMES: Record<QuizFactChipTone, string> = {
  dark: "border-white/25 text-white",
  light: "border-gi-primary/10 text-gi-primary",
};
