import type { Orientation, OrientationDetails } from "@/types/orientation";

export interface OrientationDetailsDialogProps {
  orientation: Orientation; // for its chip: its image and its colour
  details: OrientationDetails; // what is told about it
  isOpen: boolean;
  onClose: () => void;
  onCompare?: () => void; // given: the card offers to compare the result with this orientation
}

export interface OrientationDetailsDialogTitleProps {
  orientation: Orientation;
  name: string;
}

export interface OrientationDetailsDialogBodyProps {
  descriptionId: string; // the dialog is described by the block of that id
  details: OrientationDetails;
}

export interface OrientationDetailsDialogActionsProps {
  onCompare: () => void;
}
