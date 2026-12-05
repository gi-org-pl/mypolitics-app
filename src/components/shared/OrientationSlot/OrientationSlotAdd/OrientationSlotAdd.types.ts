export interface OrientationSlotAddProps {
  isWide: boolean; // an empty slot: "+ Orientacja"; after pills: a round plus
  onAdd: () => void;
  isDropTarget?: boolean; // a pill is over the slot: the place it lands on is marked
  targetName?: string;
}
