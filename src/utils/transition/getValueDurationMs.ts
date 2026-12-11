import {
  MOTION_DURATION_MS,
  VALUE_DURATION_PROPERTY,
} from "@/constants/motion";

// A time as a browser or a minifier may write it: 800ms, 0.8s or .8s.
const DURATION_PATTERN = /^(\d*\.?\d+)(ms|s)$/;

// How long a part takes to move to a new value, for code that moves it by
// itself: the pace of the place the part is in (`VALUE_DURATION_PROPERTY`),
// in milliseconds, or MOTION_DURATION_MS where no place sets one or the
// value cannot be read.
export const getValueDurationMs = (element: Element): number => {
  const match = DURATION_PATTERN.exec(
    getComputedStyle(element).getPropertyValue(VALUE_DURATION_PROPERTY).trim(),
  );

  if (!match) return MOTION_DURATION_MS;

  const amount = Number(match[1]);

  return match[2] === "s" ? amount * 1000 : amount;
};
