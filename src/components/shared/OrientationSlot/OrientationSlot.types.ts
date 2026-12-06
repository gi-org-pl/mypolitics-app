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
  isCompact?: boolean; // a phone axis end, a module's settings: round avatars and a round plus
  isStacked?: boolean; // a compass axis end under the track: one below the other, the plus always round
  align?: "start" | "end"; // which edge a stack keeps to: the end of the axis it belongs to
  targetName?: string; // what the slot belongs to, for the add button's name
}
