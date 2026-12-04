import type { Orientation } from "@/types/orientation";

// What the illustrations of the result modules share. They are drawn in the
// explanation of a module (ModuleIllustration).

// How long an illustration shows one of its steps before the next.
export const ILLUSTRATION_STEP_MS = 1600;

// The orientations an illustration draws: no names and no images, only the
// colours of the brand, so that nothing in it reads as a real result.
const placeholder = (id: string, color: string): Orientation => ({
  id: `illustration-${id}`,
  type: "other",
  color,
});

export const PLACEHOLDER_ORIENTATIONS = {
  red: placeholder("red", "#e54c3c"),
  green: placeholder("green", "#4eb96f"),
  blue: placeholder("blue", "#0092b8"),
  purple: placeholder("purple", "#945ba4"),
  orange: placeholder("orange", "#f89d37"),
  turquoise: placeholder("turquoise", "#27b899"),
} as const;
