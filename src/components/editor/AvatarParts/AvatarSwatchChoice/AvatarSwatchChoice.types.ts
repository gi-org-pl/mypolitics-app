import type { AvatarConfig } from "@/types/avatar";

export interface AvatarSwatchChoiceProps {
  slot: string; // the colour slot chosen in this row
  config: AvatarConfig;
  isNamed?: boolean; // the name shown above the dots: the tab has more than one colour
  onChange: (config: AvatarConfig) => void;
}
