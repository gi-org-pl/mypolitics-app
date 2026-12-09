import type { AvatarConfig } from "@/types/avatar";

export interface AvatarPreviewProps {
  config: AvatarConfig; // the orientation's avatar
  color?: string; // the orientation colour
  name: string; // the orientation's name, as the result and the ranking show it
}
