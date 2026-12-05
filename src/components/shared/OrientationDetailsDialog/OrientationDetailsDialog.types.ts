import type { Orientation } from "@/types/orientation";
import type { OrientationDetails } from "@/utils/orientation/getOrientationDetails";

export interface OrientationDetailsDialogProps {
  orientation: Orientation; // for its mark, its colour and its kind
  details: OrientationDetails; // what is told about it
  isOpen: boolean;
  onClose: () => void;
  onCompare?: () => void; // given: the card offers to compare the result with this orientation
}
