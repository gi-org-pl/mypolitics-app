import { type RefObject, useEffect, useRef } from "react";

const NEXT_CONTROL = "[data-build-next], [data-build-footer] :is(a, button)";

// Keeps the keyboard in the quiz while it is made: a press removes its own
// button, so the focus goes on to the next one - the next piece, then the
// button that sends the quiz, then the start. A pasted reply puts it at the
// start of the quiz. It never scrolls after a pointer, which would jump over
// the piece that has just appeared.
export const useBuildFocus = (
  stageRef: RefObject<HTMLDivElement | null>,
  { way, count, isSent }: { way: string; count: number; isSent: boolean },
) => {
  const last = useRef({ way, count, isSent });

  useEffect(() => {
    const previous = last.current;
    last.current = { way, count, isSent };

    const isAdded = previous.way === way && count > previous.count;
    const isJustSent = isSent && !previous.isSent;
    const stage = stageRef.current;

    if (!stage || !(isAdded || isJustSent)) return;
    if (way === "ai" && isAdded) {
      if (previous.count === 0) stage.focus({ preventScroll: true });
      return;
    }

    const next = stage.querySelector<HTMLElement>(NEXT_CONTROL);
    next?.focus({ preventScroll: true });
    if (next?.matches(":focus-visible"))
      next.scrollIntoView({ block: "nearest" });
  }, [stageRef, way, count, isSent]);
};
