// The marks of the header are 65 px large: twice that on a phone, and as
// large as the stage allows beside the statement.
export const PORTRAIT_SCALE_CLASS_NAME =
  "origin-top-left scale-200 md:scale-320";

// The new mark comes a little over its size and settles: the change happens
// at one percent, not over several.
export const PORTRAIT_JUMP_CLASS_NAME =
  "transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.3,1.6,0.6,1)] motion-reduce:transition-none";

// The arc of the ring grows at the pace of the bar under it.
export const PORTRAIT_RING_CLASS_NAME =
  "[&_circle]:transition-[stroke-dasharray,stroke] [&_circle]:duration-[var(--motion-value-duration,300ms)] [&_circle]:ease-in-out motion-reduce:[&_circle]:transition-none";
