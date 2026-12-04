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

// A mark that moves along a bar or across a map when its value changes, and
// fades in when it first appears.
export const MOVE_CLASS_NAME =
  "transition-[left,right,top,width,opacity] duration-300 ease-in-out motion-reduce:transition-none starting:opacity-0";

// The fill of a bar: it grows to a new value, and is uncovered from its own
// end when it first appears (a wipe, so the number inside is never squeezed).
export const FILL_CLASS_NAME =
  "transition-[width,clip-path] duration-300 ease-in-out motion-reduce:transition-none [clip-path:inset(0)]";
export const FILL_FROM_START_CLASS_NAME =
  "starting:[clip-path:inset(0_100%_0_0)]";
export const FILL_FROM_END_CLASS_NAME =
  "starting:[clip-path:inset(0_0_0_100%)]";
