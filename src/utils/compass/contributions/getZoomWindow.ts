import { ZOOM_WINDOW_MARGIN, ZOOM_WINDOW_MIN_HALF } from "@/constants/results";
import type { CompassPlanePoint, CompassZoomWindow } from "@/types/results";

const MAP_HALF = 1;

// The part of the map a zoomed view shows so that every point given is in
// it: a square around the middle of the points, as large as their spread
// times `ZOOM_WINDOW_MARGIN`, never smaller than `ZOOM_WINDOW_MIN_HALF` each
// way and never larger than the map. The square is moved, not cut, to stay
// on the map. `scale` is how many times the view magnifies the map. No
// points: the whole map.
export const getZoomWindow = (
  points: readonly CompassPlanePoint[],
): CompassZoomWindow => {
  if (points.length === 0) {
    return { centre: { x: 0, y: 0 }, half: MAP_HALF, scale: 1 };
  }

  const xs = points.map(({ x }) => x);
  const ys = points.map(({ y }) => y);
  const spread = Math.max(
    Math.max(...xs) - Math.min(...xs),
    Math.max(...ys) - Math.min(...ys),
  );
  const half = Math.min(
    MAP_HALF,
    Math.max(ZOOM_WINDOW_MIN_HALF, (spread / 2) * ZOOM_WINDOW_MARGIN),
  );
  const keepOnMap = (value: number): number =>
    Math.min(MAP_HALF - half, Math.max(half - MAP_HALF, value));

  return {
    centre: {
      x: keepOnMap((Math.min(...xs) + Math.max(...xs)) / 2),
      y: keepOnMap((Math.min(...ys) + Math.max(...ys)) / 2),
    },
    half,
    scale: MAP_HALF / half,
  };
};
