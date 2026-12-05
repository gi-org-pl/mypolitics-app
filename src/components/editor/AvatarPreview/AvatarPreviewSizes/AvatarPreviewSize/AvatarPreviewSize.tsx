import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";

import type { AvatarPreviewSizeProps } from "./AvatarPreviewSize.types";

// The avatar at one size, over that size in px.
export const AvatarPreviewSize = ({
  config,
  color,
  size,
}: AvatarPreviewSizeProps) => (
  <div className="flex flex-col items-center gap-1.5">
    <AvatarRenderer config={config} color={color} size={size} />
    <span className="text-xs leading-3.5 font-bold text-gi-primary/50">
      {size}
    </span>
  </div>
);
