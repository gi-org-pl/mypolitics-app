import type { ReactNode } from "react";

import type { NolanQuadrants } from "@/components/results/NolanChart/NolanChart.types";
import type {
  CompassMapOther,
  CompassMapPoint,
} from "@/components/shared/CompassMap/CompassMap.types";
import type { Orientation } from "@/types/orientation";
import type { NolanPosition } from "@/types/results";

export interface NolanMapProps {
  description: string;
  horizontalName: string;
  verticalName: string;
  quadrants?: Partial<NolanQuadrants>;
  position: NolanPosition | null;
  trail?: CompassMapPoint[]; // the way to the position, as a dotted line
  region?: CompassMapPoint[] | null;
  otherOrientation?: Orientation;
  otherPosition: NolanPosition | null;
  others?: CompassMapOther[]; // every other of a group. Given = drawn in place of the single other side
  children?: ReactNode; // laid over the square of the map, outside of its image, so it can hold controls
}
