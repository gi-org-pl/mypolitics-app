import type { CompassMapPosition } from "@/components/shared/CompassMap/CompassMap.types";

// Where the person's dot stands after the first question: in the middle of
// the map, where every taker starts - the first question of the identity quiz
// does not move it yet (the owner's decision, #621). At the centre level no
// quadrant is filled, whichever one is named.
export const CENTRE_POSITION: CompassMapPosition = {
  x: 0,
  y: 0,
  level: "centre",
  quadrant: "topRight",
};
