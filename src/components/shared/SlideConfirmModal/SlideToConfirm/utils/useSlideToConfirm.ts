import { type KeyboardEvent, type PointerEvent, useRef, useState } from "react";

import {
  SLIDE_CONFIRM_SHARE,
  SLIDE_INSET,
  SLIDE_KEY_STEP_SHARE,
} from "../SlideToConfirm.constants";

// The knob of slide-to-confirm: dragged with a pointer (mouse, pen or
// finger) along the track, or moved with the arrow keys. Reaching the end -
// or letting go past most of the way - confirms; letting go earlier slides it
// back. Enter, Space and End confirm at once, Home goes back to the start.
// The way the knob can travel is measured at every move, so the track may
// change its width with the screen. Disabled, it takes no pointer and no
// key; when it is enabled again after a confirmation (the request behind it
// failed and the dialog stays open), the knob goes back to the start so the
// step can be tried again.
export const useSlideToConfirm = (
  onConfirm: () => void,
  isDisabled = false,
) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const knobRef = useRef<HTMLDivElement | null>(null);
  const startRef = useRef<{ x: number; offset: number } | null>(null);
  const offsetRef = useRef(0);
  const [offset, setOffsetState] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [wasDisabled, setWasDisabled] = useState(isDisabled);

  const setOffset = (next: number) => {
    offsetRef.current = next;
    setOffsetState(next);
  };

  if (wasDisabled !== isDisabled) {
    setWasDisabled(isDisabled);

    if (!isDisabled && isDone) {
      setIsDone(false);
      setOffset(0);
    }
  }

  const isLocked = isDone || isDisabled;

  const measure = () => {
    const track = trackRef.current?.getBoundingClientRect().width ?? 0;
    const knob = knobRef.current?.getBoundingClientRect().width ?? 0;

    return Math.max(track - knob - 2 * SLIDE_INSET, 0);
  };

  const finish = (max: number) => {
    setOffset(max);
    setIsDone(true);
    onConfirm();
  };

  const moveTo = (next: number) => {
    const max = measure();
    const clamped = Math.min(Math.max(next, 0), max);

    if (max > 0 && clamped >= max) finish(max);
    else setOffset(clamped);
  };

  return {
    trackRef,
    knobRef,
    offset,
    isDragging,
    share: offset / (measure() || 1),
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (isLocked) return;

      event.currentTarget.setPointerCapture?.(event.pointerId);
      startRef.current = { x: event.clientX, offset: offsetRef.current };
      setIsDragging(true);
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const start = startRef.current;

      if (!start) return;

      setOffset(
        Math.min(
          Math.max(start.offset + event.clientX - start.x, 0),
          measure(),
        ),
      );
    },
    onPointerUp: () => {
      if (!startRef.current) return;

      startRef.current = null;
      setIsDragging(false);

      const max = measure();

      if (max > 0 && offsetRef.current >= max * SLIDE_CONFIRM_SHARE) {
        finish(max);
      } else setOffset(0);
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (isLocked) return;

      const step = measure() * SLIDE_KEY_STEP_SHARE;
      const moves: Record<string, () => void> = {
        ArrowRight: () => moveTo(offsetRef.current + step),
        ArrowUp: () => moveTo(offsetRef.current + step),
        ArrowLeft: () => moveTo(offsetRef.current - step),
        ArrowDown: () => moveTo(offsetRef.current - step),
        Home: () => setOffset(0),
        End: () => finish(measure()),
        Enter: () => finish(measure()),
        " ": () => finish(measure()),
      };

      if (!Object.hasOwn(moves, event.key)) return;

      event.preventDefault();
      moves[event.key]();
    },
  };
};
