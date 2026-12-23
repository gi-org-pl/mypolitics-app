import type { Orientation } from "@/types/orientation";

// What the illustrations of the result modules share. They are drawn in the
// explanation of a module (ModuleIllustration).

// How long an illustration shows one of its steps before the next.
export const ILLUSTRATION_STEP_MS = 1600;

// The colours of the brand an illustration draws in.
export const PLACEHOLDER_COLORS = {
  red: "#e54c3c",
  green: "#4eb96f",
  blue: "#0092b8",
  purple: "#945ba4",
  orange: "#f89d37",
  turquoise: "#27b899",
} as const;

type PlaceholderColor = keyof typeof PLACEHOLDER_COLORS;

// The orientations an illustration draws: no names and no images, only the
// colours of the brand, so that nothing in it reads as a real result.
export const PLACEHOLDER_ORIENTATIONS = Object.fromEntries(
  Object.entries(PLACEHOLDER_COLORS).map(([name, color]) => [
    name,
    { id: `illustration-${name}`, type: "other", color },
  ]),
) as Record<PlaceholderColor, Orientation>;

// A part of a module's illustration that comes in at a later step: it holds
// its place from the start and fades in, so the illustration keeps its height
// and the text under it never moves.
export const ILLUSTRATION_REVEAL_CLASS_NAME =
  "w-full min-w-0 transition-opacity duration-300 ease-in-out motion-reduce:transition-none";
