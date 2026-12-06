import type { AvatarConfig, AvatarStyle } from "@/types/avatar";

export interface AvatarStyleSelectProps {
  labelledBy: string; // the id of the visible name of the field
  config: AvatarConfig; // this orientation's avatar; its style is the chosen tile
  color?: string; // the orientation colour
  onChange: (style: AvatarStyle) => void;
}
