// How the result modules, the editor and the shared visuals move from one
// state to the next: over the 300 ms of the legacy questionnaire, eased in
// and out, and not at all under reduced motion. Athena has no motion tokens
// yet, so the app keeps its own here. Every class name is written out in
// full, so that Tailwind finds it.

// The motion tokens of everything that moves from one state to the next,
// for the code that animates by itself (the Web Animations API) rather than
// with the class names below: a move, a change of height and the entry of
// new content take MOTION_DURATION_MS; content that leaves goes in half that
// time, so it is gone before what takes its place has fully arrived. A
// movement is eased in and out, as the class names are.
export const MOTION_DURATION_MS = 300;
export const MOTION_EXIT_DURATION_MS = 150;
export const MOTION_EASING = "ease-in-out";

// When one piece of content takes the place of another, the new one arrives
// quickly and settles slowly (eased out), and the old one lingers and then
// goes quickly (eased in). Eased in and out, both would be faint at the same
// moment, early in the change, and the place would blink empty.
export const MOTION_ENTER_EASING = "ease-out";
export const MOTION_EXIT_EASING = "ease-in";

// A change of height takes longer the further it goes: this much per pixel
// on top of the pace of the place it is in, up to MOTION_LONG_DURATION_MS
// (or that pace, if it is slower), so a box that opens by a screen's height
// does not cross it in the time of a click.
export const MOTION_MS_PER_PX = 0.4;
export const MOTION_LONG_DURATION_MS = 600;

// Content that takes the place of other content fades in, eased out: when
// it is first drawn, and when it is shown again after being hidden.
export const FADE_IN_CLASS_NAME =
  "transition-opacity duration-300 ease-out motion-reduce:transition-none starting:opacity-0";

// A control whose colours follow its state - hovered, pressed, picked, a
// place to drop on: its fill, border, text and outline colour and its
// opacity move to the new state.
export const TINT_CLASS_NAME =
  "transition-[color,background-color,border-color,outline-color,opacity] duration-300 ease-in-out motion-reduce:transition-none";

// Something that appears over or among other content - a menu, a pill placed
// in a slot, a popover: it fades in from a little smaller than its size. The
// size changes with `scale`, so nothing around it moves.
export const POP_IN_CLASS_NAME =
  "transition-[opacity,scale] duration-300 ease-in-out motion-reduce:transition-none starting:scale-95 starting:opacity-0";

// A bottom sheet comes up from the bottom edge of the screen.
export const SLIDE_UP_CLASS_NAME =
  "transition-[translate] duration-300 ease-in-out motion-reduce:transition-none starting:translate-y-full";

// A chevron that turns when what it controls opens or closes.
export const TURN_CLASS_NAME =
  "transition-transform duration-300 ease-in-out motion-reduce:transition-none";

// A value that changes by itself, with nobody acting on it - the example
// results of a quiz's landing page moving on to the next example - is
// watched rather than caused, so its marks, fills and rows move to the new
// values more slowly than after a click: this long, eased in and out.
export const MOTION_AMBIENT_DURATION_MS = 800;

// How long a mark, a fill or a row takes to move to a new value: the custom
// property a place sets to change the pace of every value inside it
// (`AMBIENT_PACE_CLASS_NAME`), MOTION_DURATION_MS where nothing sets it.
export const VALUE_DURATION_PROPERTY = "--motion-value-duration";

// A place whose values change by themselves: everything inside it that moves
// to a new value takes MOTION_AMBIENT_DURATION_MS.
export const AMBIENT_PACE_CLASS_NAME = "[--motion-value-duration:800ms]";

// A mark that moves along a bar or across a map when its value changes. It
// is drawn in place at once when it first appears - also when its panel is
// shown again - and moves only from one value to the next, at the pace of
// the place it is in (`VALUE_DURATION_PROPERTY`).
export const MOVE_CLASS_NAME =
  "transition-[left,right,top,width] duration-[var(--motion-value-duration,300ms)] ease-in-out motion-reduce:transition-none";

// The fill of a bar: it grows or shrinks to a new value. Like a mark, it is
// drawn at its value at once when it first appears, and moves at the pace of
// the place it is in; only a fill that appears in an axis already on screen
// is uncovered (see `FILL_UNCOVER`).
export const FILL_CLASS_NAME =
  "transition-[width] duration-[var(--motion-value-duration,300ms)] ease-in-out motion-reduce:transition-none";

// How a fill that appears in an axis already on screen - a masked bar
// uncovered after a guess - is uncovered from its own end: a wipe, so the
// number inside is never squeezed.
export const FILL_UNCOVER = {
  durationMs: 300,
  easing: "ease-in-out",
  from: { start: "inset(0 100% 0 0)", end: "inset(0 0 0 100%)" },
  to: "inset(0)",
} as const;

// A point thrown from an answer to what it counts for is in the air this long.
export const POINT_FLIGHT_DURATION_MS = 480;

// How the browser says that a person wants less movement.
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// Where the choice of the stop-motion button is kept - "true" for stopped,
// "false" for moving, nothing while the person has not chosen - so it holds
// on every page and on the next visit too (WCAG 2.2.2).
export const MOTION_PAUSE_STORAGE_KEY = "mypolitics:motion-paused";

// The attribute of the root element that tells the stylesheet whether
// anything may move: "on" or "off" (`isMotionReduced`).
export const MOTION_ATTRIBUTE = "data-motion";

// The answer of `isMotionReduced` as an inline script for the head of the
// document: it marks the root element before the first paint, so a
// prerendered page does not move while the app loads for a person who does
// not want it to. It cannot import anything, so it repeats that rule; a unit
// test holds the two equal.
export const MOTION_SCRIPT = `(function(){var c=null;try{c=localStorage.getItem("${MOTION_PAUSE_STORAGE_KEY}")}catch(e){}var off=c==="true"||(c!=="false"&&(!window.matchMedia||matchMedia("${REDUCED_MOTION_QUERY}").matches));document.documentElement.setAttribute("${MOTION_ATTRIBUTE}",off?"off":"on")})()`;
