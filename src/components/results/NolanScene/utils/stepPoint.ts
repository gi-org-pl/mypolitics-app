import type { CompassPlanePoint } from "@/types/results";
import { clamp } from "@/utils/number/clamp";

const toCoordinate = (value: number, step?: number): number =>
  step === undefined
    ? value
    : Math.round(clamp(value + step, -1, 1) * 100) / 100;

// The point moved by a step along each axis, kept on the map and to two
// decimal places, as the coordinates are written. An axis without a step
// keeps its coordinate as it is.
export const stepPoint = (
  { x, y }: CompassPlanePoint,
  step: Partial<CompassPlanePoint>,
): CompassPlanePoint => ({
  x: toCoordinate(x, step.x),
  y: toCoordinate(y, step.y),
});
