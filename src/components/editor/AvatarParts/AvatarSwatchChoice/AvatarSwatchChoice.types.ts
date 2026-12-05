import type { AvatarConfig } from "@/types/avatar";

export interface AvatarSwatchChoiceProps {
  slot: string; // the colour slot chosen in this row
  config: AvatarConfig;
  onChange: (config: AvatarConfig) => void;
}
