import {
  SWIPE_LEAVE_MIN_SPEED,
  SWIPE_LEAVE_MS,
} from "@/constants/survey-swipe";

const SECONDS = SWIPE_LEAVE_MS / 1000;

// The way of a card that leaves: from the speed the finger gave it, gaining
// speed all the way, it goes `distance` in SWIPE_LEAVE_MS. The answer is how
// far it is after some seconds.
export const getLeavingCourse = (
  distance: number,
  speed: number, // px/s, towards the side
) => {
  const start = Math.min(
    Math.max(speed, SWIPE_LEAVE_MIN_SPEED),
    distance / SECONDS,
  );
  const gain = (2 * (distance - start * SECONDS)) / SECONDS ** 2;

  return (seconds: number): number =>
    start * seconds + (gain * seconds ** 2) / 2;
};
