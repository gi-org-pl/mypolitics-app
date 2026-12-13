import type { OrientationDrawnLook } from "@/types/editor";

export interface AvatarPreviewProps {
  look: OrientationDrawnLook; // the orientation's avatar, or its icon or image
  color?: string; // the orientation colour
  name: string; // the orientation's name, as the result and the ranking show it
}
