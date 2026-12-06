import type { AvatarRendererSize } from "@/components/shared/AvatarRenderer/AvatarRenderer.types";
import type { AvatarConfig } from "@/types/avatar";

export interface AvatarPreviewSizeProps {
  config: AvatarConfig;
  color?: string;
  size: Exclude<AvatarRendererSize, "fill">;
}
