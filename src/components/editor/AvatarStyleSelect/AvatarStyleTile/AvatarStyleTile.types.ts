import type { OrientationDrawnLook } from "@/types/editor";

export interface AvatarStyleTileProps {
  value: string; // the choice this tile stands for
  label: string; // the choice's name
  look: OrientationDrawnLook; // the orientation as this choice draws it
  color?: string; // the orientation colour
  isChosen: boolean;
}
