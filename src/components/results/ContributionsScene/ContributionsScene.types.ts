import type { NolanQuadrants } from "@/components/results/NolanChart/NolanChart.types";
import type {
  CompassPlanePoint,
  NolanPosition,
  ResolvedNolanContributions,
} from "@/types/results";

export interface ContributionsSceneProps {
  contributions: ResolvedNolanContributions;
  horizontalName: string; // the name of the horizontal axis, heading its answers
  verticalName: string; // the name of the vertical axis, heading its answers
  position: NolanPosition | null; // the result, as the compass of the module names it
  quadrants?: NolanQuadrants;
  centreName?: string;
  region?: CompassPlanePoint[]; // the uncertainty region of the result, drawn on the zoomed map
}
