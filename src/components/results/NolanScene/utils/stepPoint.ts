import type { CompassPlanePoint } from "@/types/results";
import { clamp } from "@/utils/number/clamp";

const toCoordinate = (value: number): number =>
  Math.round(clamp(value, -1, 1) * 100) / 100;

// The point moved by a step along each axis, kept on the map and to two
// decimal places, as the coordinates are written.
export const stepPoint = (
  { x, y }: CompassPlanePoint,
  step: Partial<CompassPlanePoint>,
): CompassPlanePoint => ({
  x: toCoordinate(x + (step.x ?? 0)),
  y: toCoordinate(y + (step.y ?? 0)),
});
