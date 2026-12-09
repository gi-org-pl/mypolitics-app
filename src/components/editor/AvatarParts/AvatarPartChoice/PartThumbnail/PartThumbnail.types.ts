import type { AvatarConfig } from "@/types/avatar";

export interface PartThumbnailProps {
  part: string; // the option: its radio's value
  name: string; // its name, passed translated
  avatar: AvatarConfig; // the avatar with this option
  color?: string; // the orientation colour
  isChosen: boolean;
}
