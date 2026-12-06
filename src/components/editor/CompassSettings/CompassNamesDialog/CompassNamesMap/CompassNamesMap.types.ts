import type { NolanQuadrantKey } from "@/types/results";

export interface CompassNamesMapProps {
  colors: Record<NolanQuadrantKey, string>; // the corners' colours now
  activeCorner?: NolanQuadrantKey; // the corner whose names are being typed
}
