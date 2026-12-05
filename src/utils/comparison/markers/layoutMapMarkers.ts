import { MAP_MARKER_PASSES, PIXEL_EPSILON } from "@/constants/comparison";
import type { MapMarkerOptions, PixelPoint } from "@/types/comparison";

import { clampPoint } from "./clampPoint";
import { separatePair } from "./separatePair";
import { spreadCoincidentPoints } from "./spreadCoincidentPoints";

// Where each marker of a map (the compass) is drawn, in the order of the
// points given, so that no two centres are closer than `minDistance` and
// every centre stays inside the bounds. Identical points are first spread on
// a circle around their point; then each pass pushes every pair that is
// too close apart, symmetrically along the line between them; the passes stop
// once no pair is too close, or after MAP_MARKER_PASSES. The same points give
// the same layout. The true points are not changed: the halos stay on them.
export const layoutMapMarkers = (
  points: readonly PixelPoint[],
  { minDistance, bounds }: MapMarkerOptions,
): PixelPoint[] => {
  const placed = spreadCoincidentPoints(
    points.map((point) => clampPoint(point, bounds)),
    minDistance,
  ).map((point) => clampPoint(point, bounds));

  for (let pass = 0; pass < MAP_MARKER_PASSES; pass += 1) {
    let isSpread = true;

    for (let first = 0; first < placed.length; first += 1) {
      for (let second = first + 1; second < placed.length; second += 1) {
        const distance = Math.hypot(
          placed[second].x - placed[first].x,
          placed[second].y - placed[first].y,
        );

        if (distance < minDistance - PIXEL_EPSILON) {
          isSpread = false;
          [placed[first], placed[second]] = separatePair(
            placed[first],
            placed[second],
            minDistance,
            bounds,
          );
        }
      }
    }

    if (isSpread) break;
  }

  return placed;
};
