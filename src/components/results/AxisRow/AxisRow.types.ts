import type { UniversalAxisProps } from "@/components/shared/UniversalAxis/UniversalAxis.types";
import type { AxisComparisonEntry, AxisScale } from "@/types/axis";
import type { ResultEntry } from "@/types/results";

export interface AxisRowProps {
  name?: string;
  leadName?: string;
  start: ResultEntry;
  end: ResultEntry;
  scale?: AxisScale; // default proportional
  marker?: number | false;
  showLabels?: boolean;
  comparison?: AxisComparisonEntry;
  group?: AxisComparisonEntry[]; // every other of a group, drawn as markers only
  hasDetails?: boolean; // false = the marks of the bar do not open their orientations
  markActions?: UniversalAxisProps["markActions"]; // given = the marks of the bar run these in place of opening their orientations
}
