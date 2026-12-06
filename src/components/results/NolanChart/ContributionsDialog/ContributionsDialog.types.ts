import type { CompassMapQuadrants } from "@/components/shared/CompassMap/CompassMap.types";
import type {
  CompassPlanePoint,
  ResolvedNolanContributions,
} from "@/types/results";

export interface ContributionsDialogProps {
  contributions: ResolvedNolanContributions;
  horizontalName: string; // the name of the horizontal axis, heading its answers
  verticalName: string; // the name of the vertical axis, heading its answers
  quadrants?: CompassMapQuadrants;
  region?: CompassPlanePoint[]; // the uncertainty region of the result, drawn on the zoomed map
  isOpen: boolean;
  onClose: () => void;
}
