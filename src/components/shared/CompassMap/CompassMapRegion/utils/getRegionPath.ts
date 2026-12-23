import { getClosedCurvePath } from "@/utils/compass/geometry/getClosedCurvePath";
import { getMapPoint } from "@/utils/results/compass/getMapPoint";
import type { CompassMapPoint } from "../../CompassMap.types";
import { REGION_VIEW_SIZE } from "../CompassMapRegion.constants";

// The outline of a region as one closed path for a square of
// `REGION_VIEW_SIZE`: a smooth curve (`getClosedCurvePath`) through every
// point, in the order given, each point placed with the mapping the dot
// uses. Nothing for fewer than 3 points.
export const getRegionPath = (points: readonly CompassMapPoint[]): string =>
  getClosedCurvePath(
    points.map((point) => {
      const { x, y } = getMapPoint(point);

      return { x: x * REGION_VIEW_SIZE, y: y * REGION_VIEW_SIZE };
    }),
  );
