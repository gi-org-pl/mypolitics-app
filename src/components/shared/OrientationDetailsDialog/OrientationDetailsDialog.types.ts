import type { Orientation } from "@/types/orientation";
import type { OrientationDetails } from "@/utils/orientation/getOrientationDetails";

export interface OrientationDetailsDialogProps {
  orientation: Orientation; // for its mark: the colour and the image
  details: OrientationDetails; // what is told about it
  isOpen: boolean;
  onClose: () => void;
}
