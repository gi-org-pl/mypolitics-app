import type { NolanAxisDirection } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import type { NolanPoleSide } from "@/types/results";
import type { NolanPole } from "../../../NolanChart.types";

export interface NolanSideDialogProps {
  axisName: string; // the name of the axis, as the card writes it
  pole: NolanPole; // the side explained
  side: NolanPoleSide;
  direction: NolanAxisDirection;
  isOpen: boolean;
  onClose: () => void;
}
