// How the result modules and the shared visuals move from one state to the
// next: over the 300 ms of the legacy questionnaire, eased in and out, and
// not at all under reduced motion. Athena has no motion tokens yet, so the
// app keeps its own here. Every class name is written out in full, so that
// Tailwind finds it.

// Content that takes the place of other content fades in: when it is first
// drawn, and when it is shown again after being hidden.
export const FADE_IN_CLASS_NAME =
  "transition-opacity duration-300 ease-in-out motion-reduce:transition-none starting:opacity-0";

// A chevron that turns when what it controls opens or closes.
export const TURN_CLASS_NAME =
  "transition-transform duration-300 ease-in-out motion-reduce:transition-none";

// A mark that moves along a bar or across a map when its value changes. It
// is drawn in place at once when it first appears - also when its panel is
// shown again - and moves only from one value to the next.
export const MOVE_CLASS_NAME =
  "transition-[left,right,top,width] duration-300 ease-in-out motion-reduce:transition-none";

// The fill of a bar: it grows or shrinks to a new value. Like a mark, it is
// drawn at its value at once when it first appears; only a fill that appears
// in an axis already on screen is uncovered (see `FILL_UNCOVER`).
export const FILL_CLASS_NAME =
  "transition-[width] duration-300 ease-in-out motion-reduce:transition-none";

// How a fill that appears in an axis already on screen - a masked bar
// uncovered after a guess - is uncovered from its own end: a wipe, so the
// number inside is never squeezed.
export const FILL_UNCOVER = {
  durationMs: 300,
  easing: "ease-in-out",
  from: { start: "inset(0 100% 0 0)", end: "inset(0 0 0 100%)" },
  to: "inset(0)",
} as const;
