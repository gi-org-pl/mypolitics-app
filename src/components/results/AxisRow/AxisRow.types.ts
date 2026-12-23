import type { UniversalAxisProps } from "@/components/shared/UniversalAxis/UniversalAxis.types";
import type { AxisEntry } from "@/types/axis";
import type { ResultEntry } from "@/types/results";

export interface AxisRowProps {
  name?: string;
  leadName?: string;
  start: ResultEntry;
  end: ResultEntry;
  marker?: number | false;
  showLabels?: boolean;
  comparison?: AxisEntry;
  group?: AxisEntry[]; // every other of a group, drawn as markers only
  hasDetails?: boolean; // false = the marks of the bar do not open their orientations
  markActions?: UniversalAxisProps["markActions"]; // given = the marks of the bar run these in place of opening their orientations
}
