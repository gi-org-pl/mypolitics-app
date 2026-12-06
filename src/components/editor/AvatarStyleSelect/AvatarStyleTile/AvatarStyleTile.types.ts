import type { AvatarConfig, AvatarStyle } from "@/types/avatar";

export interface AvatarStyleTileProps {
  style: AvatarStyle; // the style of this tile
  label: string; // the style's name
  config: AvatarConfig; // the orientation's avatar, drawn here in this tile's style
  color?: string; // the orientation colour
  isChosen: boolean;
}
