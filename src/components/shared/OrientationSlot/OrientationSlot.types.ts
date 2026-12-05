import type { Orientation } from "@/types/orientation";

export type SlotOrientation = Pick<
  Orientation,
  "id" | "name" | "imageUrl" | "color" | "avatar"
>;

export interface OrientationSlotProps {
  orientations: readonly SlotOrientation[]; // placed here, in order
  onAdd: () => void; // opens the picker for this slot
  onRemove: (id: string) => void;
  isSingle?: boolean; // a regular axis end: at most one orientation
  isDropTarget?: boolean; // a pill is dragged over the slot
  isCompact?: boolean; // a phone axis end: round avatar or round plus
  targetName?: string; // what the slot belongs to, for the add button's name
}
