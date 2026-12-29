import type { CompassPlanePoint } from "@/types/results";

// Points of the drawing as the `points` attribute of an SVG polygon.
export const toPoints = (points: readonly CompassPlanePoint[]): string =>
  points.map(({ x, y }) => `${x},${y}`).join(" ");
