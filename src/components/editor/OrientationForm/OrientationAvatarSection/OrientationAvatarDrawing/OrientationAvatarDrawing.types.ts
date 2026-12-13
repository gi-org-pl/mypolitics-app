import type { AvatarConfig } from "@/types/avatar";

export interface OrientationAvatarDrawingProps {
  name: string; // the orientation's name: the symbols that fit it are suggested
  avatar: AvatarConfig; // the avatar being built; an empty symbol follows the name
  color?: string; // the orientation colour
  usedSymbols: readonly string[]; // the icons the other orientations are drawn with, marked
  onChange: (avatar: AvatarConfig) => void;
}
