import type { OrientationChoice } from "@/types/comparison";

export interface SwitchChipProps {
  choice: OrientationChoice;
  isCurrent?: boolean; // the orientation compared now: outlined, and pressed
  onSwitch: (orientationId: string) => void;
}
