import type { AvatarConfig } from "@/types/avatar";

export interface AvatarPartChoiceProps {
  slot: string; // the part slot chosen in this row
  config: AvatarConfig;
  color?: string; // the orientation colour
  onChange: (config: AvatarConfig) => void;
}
