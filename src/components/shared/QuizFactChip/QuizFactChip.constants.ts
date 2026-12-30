import type { QuizFactChipTone } from "./QuizFactChip.types";

// The box and the type of the chip, which decide how wide it is.
export const CHIP_CLASS_NAME =
  "flex min-h-10 items-center gap-2 rounded-full border px-2.75 py-2 text-base leading-none font-bold tracking-[-0.01em]";
export const CHIP_ICON_SIZE_CLASS_NAME = "size-4";

// The hairline and the text of the chip on each surface.
export const TONE_CLASS_NAMES: Record<QuizFactChipTone, string> = {
  dark: "border-white/25 text-white",
  light: "border-gi-primary/10 text-gi-primary",
};
