import type { CompassPlanePoint, CompassZoomWindow } from "@/types/results";

export interface MapRegionProps {
  region: readonly CompassPlanePoint[]; // in compass units
  zoomWindow: CompassZoomWindow;
}
