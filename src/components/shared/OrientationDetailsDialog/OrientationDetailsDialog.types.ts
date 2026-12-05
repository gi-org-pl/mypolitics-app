import type { Orientation, OrientationDetails } from "@/types/orientation";

export interface OrientationDetailsDialogProps {
  orientation: Orientation; // for its mark, its colour and its kind
  details: OrientationDetails; // what is told about it
  isOpen: boolean;
  onClose: () => void;
  onCompare?: () => void; // given: the card offers to compare the result with this orientation
}

export type OrientationDetailsDialogActionsProps = Pick<
  OrientationDetailsDialogProps,
  "onClose" | "onCompare"
>;

export interface OrientationDetailsDialogTitleProps {
  orientation: Orientation; // for its mark, its colour and its kind
  name: string;
}
