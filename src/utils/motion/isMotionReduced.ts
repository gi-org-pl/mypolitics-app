import { prefersReducedMotion } from "./prefersReducedMotion";
import { readMotionPaused } from "./readMotionPaused";

// The one state of movement in the app: true - nothing moves, and a change of
// state happens at once. It is what the person chose with the stop-motion
// button, in either direction, and what they asked their browser for as long
// as they have not chosen. Everything that moves asks this, never the browser
// alone: code through here or `useIsMotionReduced`, class names through the
// `motion-reduce:` and `motion-safe:` variants of index.css.
export const isMotionReduced = (): boolean =>
  readMotionPaused() ?? prefersReducedMotion();
