import type {
  CompassMapOther,
  CompassMapPoint,
} from "@/components/shared/CompassMap/CompassMap.types";
import type { AxisScale } from "@/types/axis";
import type { Orientation } from "@/types/orientation";
import type {
  CompassSideMember,
  NolanAxisValues,
  NolanLevel,
  NolanPoleSide,
  NolanPosition,
  NolanQuadrantKey,
  ResolvedNolanContributions,
  ResultEntry,
} from "@/types/results";

export interface NolanLevelNames {
  moderate?: string;
  extreme?: string;
}

export interface NolanQuadrantNames extends NolanLevelNames {
  moderateShort?: string;
  extremeShort?: string;
}

export interface NolanPole {
  entry: ResultEntry;
  names?: NolanLevelNames;
  members?: CompassSideMember[]; // every shown orientation of the side; absent = the entry's orientation alone
}

export interface NolanAxis {
  name: string;
  start: NolanPole;
  end: NolanPole;
}

export interface NolanQuadrant {
  color?: string;
  names?: NolanQuadrantNames;
}

export type NolanQuadrants = Record<NolanQuadrantKey, NolanQuadrant>;

export interface NolanComparison {
  orientation: Orientation;
  horizontal: NolanAxisValues;
  vertical: NolanAxisValues;
  region?: CompassMapPoint[]; // the uncertainty region of the other's position; absent = their halo
}

// Somebody else on the map, with everything their position says.
export interface NolanOther extends CompassMapOther {
  position: NolanPosition;
}

export interface NolanAxisLevel {
  level: NolanLevel;
  pole: NolanPoleSide;
}

export interface NolanName {
  name: string;
  shortName: string;
}

export interface NolanTitle extends NolanName {
  look: "plain" | "moderate" | "extreme";
  color?: string;
}

export interface NolanChartProps {
  horizontal: NolanAxis;
  vertical: NolanAxis;
  quadrants: NolanQuadrants;
  centreName?: string;
  axisScale?: AxisScale; // how the two bars below the map are read, default proportional
  comparison?: NolanComparison;
  comparisons?: NolanComparison[]; // every other of a group, each a mark on the map
  contributions?: ResolvedNolanContributions; // how the answers built the position; given, the header offers the dialog that shows it
  region?: CompassMapPoint[] | null; // the uncertainty region of the taker's position (getCompassRegion); absent or null = the standard halo
  note?: string; // what the author of the quiz says of the module, repeated where the way to the result is shown
  onStatsClick?: () => void;
  onInfoClick?: () => void;
}
