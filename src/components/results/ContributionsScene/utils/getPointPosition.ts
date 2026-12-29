import type { CompassPlanePoint, NolanPosition } from "@/types/results";
import { moveValues } from "@/utils/results/compass/moveValues";
import { getNolanPosition } from "@/utils/results/getNolanPosition";

// What a point of the compass says, by the rule of the result: its quadrant
// and how far from the centre it is.
export const getPointPosition = ({
  x,
  y,
}: CompassPlanePoint): NolanPosition | null =>
  getNolanPosition(moveValues({}, x), moveValues({}, y));
