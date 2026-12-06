import type { CompassMapQuadrants } from "@/components/shared/CompassMap/CompassMap.types";
import type {
  CompassPlanePoint,
  CompassZoomWindow,
  ResolvedCategoryArrow,
} from "@/types/results";

export interface ContributionsMapProps {
  zoomWindow: CompassZoomWindow;
  arrows: ResolvedCategoryArrow[];
  position: CompassPlanePoint; // the result, where the dot is drawn
  quadrants?: CompassMapQuadrants;
  description: string; // what the map shows, for those who cannot see it
  region?: CompassPlanePoint[]; // the uncertainty region of the result, in compass units; absent = none drawn
}
