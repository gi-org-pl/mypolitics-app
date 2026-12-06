import type { Orientation } from "@/types/orientation";
import type { NolanPosition, NolanQuadrantKey } from "@/types/results";

// A place on the map. `NolanPosition` and `CompassPoint` both fit as they
// are, so neither is converted.
export type CompassMapPoint = Pick<NolanPosition, "x" | "y">;

// The taker's place. Its level and quadrant decide which quadrant is filled.
export type CompassMapPosition = Pick<
  NolanPosition,
  "x" | "y" | "level" | "quadrant"
>;

// Colours by corner. `NolanQuadrants` of `NolanChart` fits as it is.
export type CompassMapQuadrants = Partial<
  Record<NolanQuadrantKey, { color?: string }>
>;

// Which marks of a point a component draws: both its halo and its mark, or
// one of the two, when a map draws every halo below every mark.
export type MapLayer = "both" | "halo" | "marker";

// One other of a comparison on the map: who they are and their true point.
export interface CompassMapOther {
  orientation?: Orientation;
  position: CompassMapPoint;
  region?: CompassMapPoint[]; // their uncertainty region, drawn in their colour in place of their halo. Absent or fewer than 3 points = the halo
}

export interface CompassMapProps {
  quadrants?: CompassMapQuadrants;
  position: CompassMapPosition | null; // the taker: the dot, its halo and the filled quadrant. null = none of the three
  trail?: CompassMapPoint[]; // the route, oldest point first: a dotted line through the points. Fewer than two distinct points = no line
  region?: CompassMapPoint[] | null; // the uncertainty region of the position, drawn in place of the halo. Absent, null or fewer than 3 points = the halo
  otherOrientation?: Orientation; // the other side of a comparison
  otherPosition?: CompassMapPoint | null;
  others?: CompassMapOther[]; // the others of a group. Given = otherOrientation and otherPosition are not drawn
  description?: string; // given: the map is one image with this description. Absent: the parent describes it
}
