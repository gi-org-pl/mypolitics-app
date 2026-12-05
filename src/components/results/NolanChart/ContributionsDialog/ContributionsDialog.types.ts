import type { CompassMapQuadrants } from "@/components/shared/CompassMap/CompassMap.types";
import type { ResolvedNolanContributions } from "@/types/results";

export interface ContributionsDialogProps {
  contributions: ResolvedNolanContributions;
  horizontalName: string; // the name of the horizontal axis, heading its answers
  verticalName: string; // the name of the vertical axis, heading its answers
  quadrants?: CompassMapQuadrants;
  isOpen: boolean;
  onClose: () => void;
}
