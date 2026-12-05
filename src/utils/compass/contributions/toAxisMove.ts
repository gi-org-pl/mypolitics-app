import {
  CONTRIBUTION_CLEAR_MOVE_MIN,
  CONTRIBUTION_MOVE_MIN,
} from "@/constants/results";
import type { CompassAxisMove } from "@/types/results";

// A move along one axis as a sentence names it: nothing below
// `CONTRIBUTION_MOVE_MIN`, slight below `CONTRIBUTION_CLEAR_MOVE_MIN`, clear
// from it, and towards the start pole when it is negative.
export const toAxisMove = (distance: number): CompassAxisMove | null => {
  if (Math.abs(distance) < CONTRIBUTION_MOVE_MIN) return null;

  return {
    size:
      Math.abs(distance) < CONTRIBUTION_CLEAR_MOVE_MIN ? "slightly" : "clearly",
    towards: distance < 0 ? "start" : "end",
  };
};
