import type { CompassPlanePoint } from "@/types/results";

export interface MapQuadrantProps {
  origin: CompassPlanePoint; // the centre of the compass, in percentages of the map's side
  corner: CompassPlanePoint; // the far corner of the quadrant, beyond the drawing
  color: string; // a CSS colour
}
