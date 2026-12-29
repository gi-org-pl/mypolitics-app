import { QUADRANT_OPACITY } from "../ContributionsMap.constants";
import type { MapQuadrantProps } from "./MapQuadrant.types";

// One quadrant of the zoomed map, inside its SVG: the rectangle between the
// centre of the compass and a corner beyond the drawing, in a pale tint.
export const MapQuadrant = ({ origin, corner, color }: MapQuadrantProps) => (
  <rect
    data-testid="contributions-quadrant"
    x={Math.min(origin.x, corner.x)}
    y={Math.min(origin.y, corner.y)}
    width={Math.abs(corner.x - origin.x)}
    height={Math.abs(corner.y - origin.y)}
    fill={color}
    fillOpacity={QUADRANT_OPACITY}
  />
);
