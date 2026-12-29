import type { CompassMapQuadrants } from "@/components/shared/CompassMap/CompassMap.types";
import type {
  CompassPlanePoint,
  CompassZoomWindow,
  ResolvedCategoryArrow,
} from "@/types/results";

export interface ContributionsMapProps {
  zoomWindow: CompassZoomWindow;
  arrows: ResolvedCategoryArrow[];
  position: CompassPlanePoint; // where the arrows end
  dot?: CompassPlanePoint; // where the dot is while the arrows are still being drawn; absent = where they end
  hiddenIds?: readonly string[]; // the categories whose arrows are not drawn now
  ownPlace?: CompassPlanePoint; // the result, marked with a ring once the dot has left it
  quadrants?: CompassMapQuadrants;
  description: string; // what the map shows, for those who cannot see it
  region?: CompassPlanePoint[]; // the uncertainty region of the result, in compass units; absent = none drawn
}
